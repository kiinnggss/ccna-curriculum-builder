// module3.js - Module 3: IP Connectivity & Enterprise Routing
module.exports = `
<h1 class="module-header" id="module-3">Module 3: IP Connectivity & Enterprise Routing</h1>

<div class="diagram-box">
+-----------------------------------------------------------------------------------+
|                        OSPFv2 & HSRP Redundant Routing Topology                   |
|                                                                                   |
|                                [ ISP Gateway ]                                    |
|                                203.0.113.1/30                                     |
|                                      |                                            |
|                 +--------------------+--------------------+                       |
|                 | (Gi0/0/1: 10.0.0.1)     (Gi0/0/1: 10.0.0.2)|                     |
|         [ HQ-CORE-RTR-01 ] ==================== [ HQ-CORE-RTR-02 ]                 |
|         (OSPF Area 0, RID 1.1.1.1) Gi0/0/2       (OSPF Area 0, RID 2.2.2.2)       |
|         (HSRP Active - Priority 110)             (HSRP Standby - Priority 100)    |
|                 \\                                        /                        |
|                  \\  Gi0/0/0 (192.168.10.2)  Gi0/0/0     /                         |
|                   \\                      (192.168.10.3)/                          |
|                    v                                   v                          |
|       +-------------------------------------------------------------------+       |
|       |             HQ-DIST-SW-01 (Virtual Gateway: 192.168.10.1)         |       |
|       +-------------------------------------------------------------------+       |
+-----------------------------------------------------------------------------------+
</div>

<h2 class="section-header">1. The Intuitive Analogy</h2>
<div class="callout callout-analogy">
  <div class="callout-title">The Master GPS Navigation & Co-Pilot System</div>
  <p>Imagine navigating a mission-critical cross-country convoy carrying sensitive cargo:</p>
  <p><strong>1. The Routing Table (The Master Map):</strong> You have road signs (Connected routes), an immutable paper atlas drawn by the highway commissioner (Static Routes), and an active satellite-fed live GPS (Dynamic Routing like OSPF). If the atlas and the GPS conflict, your trust index (<strong>Administrative Distance</strong>) determines which source you believe.</p>
  <p><strong>2. Longest Prefix Match (Specific Street Address vs. Postal Code):</strong> If one sign says "California &rarr; West", another says "Los Angeles &rarr; Exit 5", and a third says "742 Evergreen Terrace &rarr; Turn Right", you ALWAYS follow the most specific destination rule regardless of speed limit or road width.</p>
  <p><strong>3. OSPF Link-State (Real-Time Mesh Topology):</strong> Instead of asking your neighbor for directions blindly (Distance Vector hearsay), every driver broadcasts a radar scan of their surrounding roads. Every vehicle reconstructs an identical 3D map of the entire nation and runs Dijkstra's algorithm to calculate the absolute shortest path mathematically.</p>
  <p><strong>4. HSRP (Dual Active/Standby Co-Pilots):</strong> If the lead driver suddenly suffers a medical emergency, the co-pilot seated next to them grabs the steering wheel and foot pedals in a fraction of a second (HSRP Virtual IP failover) without the passengers ever feeling a bump.</p>
</div>

<h2 class="section-header">2. Deep-Dive Technical Theory</h2>

<h3 class="subsection-header">2.1 The Routing Table Decision Engine</h3>
<p>When a router receives an IP packet, it executes a three-tier decision hierarchy:</p>
<ol>
  <li><strong>Tier 1: Longest Prefix Match (Specificity Wins):</strong> The router searches for the route with the most matching leading binary bits (highest prefix length). A <code>/28</code> route ALWAYS beats a <code>/24</code> route, which ALWAYS beats a <code>/16</code> route, regardless of Administrative Distance or Metric.</li>
  <li><strong>Tier 2: Administrative Distance (AD - Source Credibility):</strong> If two routing protocols advertise the <em>exact same prefix and mask</em>, the route with the lower AD is installed into the Routing Table (RIB).</li>
  <li><strong>Tier 3: Metric (Path Cost):</strong> If the exact same prefix is learned from multiple paths <em>within the same routing protocol</em>, the path with the lowest metric is selected. If metrics are equal, <strong>Equal-Cost Multi-Path (ECMP)</strong> load-balancing occurs (up to 4 paths by default in Cisco IOS).</li>
</ol>

<table>
  <thead>
    <tr>
      <th>Routing Source Code</th>
      <th>Protocol Origin</th>
      <th>Default Administrative Distance (AD)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>L</strong></td>
      <td>Local Host Route (/32 or /128 interface IP)</td>
      <td><strong>0</strong></td>
    </tr>
    <tr>
      <td><strong>C</strong></td>
      <td>Directly Connected Subnet</td>
      <td><strong>0</strong></td>
    </tr>
    <tr>
      <td><strong>S</strong></td>
      <td>Static Route</td>
      <td><strong>1</strong></td>
    </tr>
    <tr>
      <td><strong>D (Ext)</strong></td>
      <td>EIGRP External Route (Redistributed)</td>
      <td><strong>170</strong></td>
    </tr>
    <tr>
      <td><strong>D</strong></td>
      <td>EIGRP Internal Route</td>
      <td><strong>90</strong></td>
    </tr>
    <tr>
      <td><strong>O</strong></td>
      <td>OSPF (Open Shortest Path First)</td>
      <td><strong>110</strong></td>
    </tr>
    <tr>
      <td><strong>I</strong></td>
      <td>IS-IS (Intermediate System to Intermediate System)</td>
      <td><strong>115</strong></td>
    </tr>
    <tr>
      <td><strong>R</strong></td>
      <td>RIP (Routing Information Protocol)</td>
      <td><strong>120</strong></td>
    </tr>
    <tr>
      <td><strong>B (eBGP)</strong></td>
      <td>External BGP (Different AS)</td>
      <td><strong>20</strong></td>
    </tr>
    <tr>
      <td><strong>B (iBGP)</strong></td>
      <td>Internal BGP (Same AS)</td>
      <td><strong>200</strong></td>
    </tr>
    <tr>
      <td><strong>N/A</strong></td>
      <td>Unreachable / Dropped (Untrusted)</td>
      <td><strong>255</strong></td>
    </tr>
  </tbody>
</table>

<h3 class="subsection-header">2.2 Static Routing Architectures</h3>
<ul>
  <li><strong>Standard Static Route:</strong> Directs traffic for a specific remote subnet to a next-hop IP or local exit interface: <code>ip route 172.16.0.0 255.255.0.0 10.0.0.2</code>.</li>
  <li><strong>Default Route (Gateway of Last Resort):</strong> Matches all unlisted destinations: <code>ip route 0.0.0.0 0.0.0.0 203.0.113.1</code>.</li>
  <li><strong>Host Route:</strong> Matches an individual device using a <code>/32</code> mask: <code>ip route 192.168.1.50 255.255.255.255 10.0.0.2</code>.</li>
  <li><strong>Floating Static Route:</strong> An automated backup route configured with an Administrative Distance higher than the primary dynamic routing protocol (e.g., AD = <code>115</code> vs OSPF <code>110</code>). Remains hidden from the routing table until the primary link fails.</li>
</ul>

<h3 class="subsection-header">2.3 Inter-VLAN Routing: ROAS vs. Layer 3 SVI</h3>
<ul>
  <li><strong>Router-on-a-Stick (ROAS):</strong> A single physical router interface connects to a trunk port on a Layer 2 switch. The interface is partitioned into logical <strong>subinterfaces</strong> (e.g., <code>Gi0/0/0.10</code>), each tagged with an 802.1Q VLAN ID and acting as the default gateway for that VLAN. Limited by physical link bandwidth.</li>
  <li><strong>Multilayer Switching (Switch Virtual Interfaces - SVIs):</strong> High-speed hardware-based routing inside a Layer 3 switch using dedicated ASIC forwarding. Configured via <code>interface vlan &lt;ID&gt;</code> after executing global <code>ip routing</code>. Provides wire-speed multi-gigabit throughput.</li>
  <li><strong>Routed Switchport:</strong> Converts a Layer 2 switchport into a dedicated Layer 3 interface by running <code>no switchport</code> and assigning an IP address directly.</li>
</ul>

<h3 class="subsection-header">2.4 Dynamic Routing with Single-Area OSPFv2</h3>
<p>OSPFv2 (RFC 2328) is an open-standard, classless, link-state routing protocol operating inside an Autonomous System.</p>

<p><strong>1. OSPF Router ID (RID) Election Hierarchy:</strong></p>
<ol>
  <li>Manually configured 32-bit value (<code>router-id 1.1.1.1</code>).</li>
  <li>Highest active IPv4 address on any logical <strong>Loopback interface</strong>.</li>
  <li>Highest active IPv4 address on any operational <strong>Physical interface</strong>.</li>
</ol>

<p><strong>2. OSPF 7-State Neighbor State Machine:</strong></p>
<div class="diagram-box">
[ Down ] ----> [ Init ] ----> [ 2-Way ] ----> [ ExStart ] ----> [ Exchange ] ----> [ Loading ] ----> [ Full ]
No hellos      Hello          Bidirectional   Master/Slave      Exchanging         Requesting        Full database
received       received       communication   negotiated        DBD packets        LSUs (LSR)        synchronized
               from neighbor  (DR/BDR elected)
</div>

<p><strong>3. OSPF Network Types & DR/BDR Mechanics:</strong></p>
<ul>
  <li><strong>Point-to-Point (P2P):</strong> Configured on serial or direct router links. No DR/BDR elected. Packets multicast to <code>224.0.0.5</code> (All OSPF Routers).</li>
  <li><strong>Broadcast Multiaccess:</strong> Ethernet environments. Elects a <strong>Designated Router (DR)</strong> and <strong>Backup Designated Router (BDR)</strong> to prevent $N(N-1)/2$ full-mesh neighbor adjacencies.
    <ul>
      <li><em>Election Criteria:</em> Highest <strong>OSPF Interface Priority</strong> (0–255; default = 1; Priority 0 = DROther, never eligible). If tied, highest Router ID wins. Non-preemptive.</li>
      <li><em>Multicast Groups:</em> DR and BDR listen on <code>224.0.0.6</code> (All DR Routers). All DROther routers listen on <code>224.0.0.5</code>.</li>
    </ul>
  </li>
</ul>

<h3 class="subsection-header">2.5 First Hop Redundancy Protocols (FHRP): HSRP</h3>
<p>Hot Standby Router Protocol (Cisco Proprietary / RFC 2281) provides transparent default gateway redundancy for end hosts.</p>

<table>
  <thead>
    <tr>
      <th>Parameter</th>
      <th>HSRP Version 1</th>
      <th>HSRP Version 2</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Multicast Address</strong></td>
      <td><code>224.0.0.2</code> (Conflicts with CGMP)</td>
      <td><code>224.0.0.102</code> (Matches VRRP design)</td>
    </tr>
    <tr>
      <td><strong>Virtual MAC Format</strong></td>
      <td><code>0000.0c07.acXX</code> (XX = 8-bit hex Group ID 0–255)</td>
      <td><code>0000.0c9f.fXXX</code> (XXX = 12-bit hex Group ID 0–4095)</td>
    </tr>
    <tr>
      <td><strong>IPv6 Support</strong></td>
      <td>No</td>
      <td><strong>Yes</strong> (Virtual MAC: <code>0005.73a0.0XXX</code>)</td>
    </tr>
    <tr>
      <td><strong>Default Priority</strong></td>
      <td>100 (Range: 0 – 255)</td>
      <td>100 (Range: 0 – 255)</td>
    </tr>
  </tbody>
</table>

<p><strong>HSRP Operational States:</strong> <code>Initial</code> &rarr; <code>Listen</code> &rarr; <code>Speak</code> &rarr; <code>Standby</code> &rarr; <code>Active</code>.</p>
<p><strong>Preemption:</strong> By default, if a higher-priority router boots up, it will NOT take over from an already Active router. Enabling <strong><code>standby &lt;group&gt; preempt</code></strong> forces the higher-priority router to reclaim the Active role immediately.</p>

<h2 class="section-header">3. Math & Logic Breakdown: OSPF Cost Calculation</h2>
<p>OSPF calculates the metric (Cost) of an interface using the following formula:</p>
$$\text{Cost} = \frac{\text{Reference Bandwidth}}{\text{Interface Bandwidth}}$$
<p>By default, Cisco IOS uses a Reference Bandwidth of $100\,\text{Mbps}$ ($10^8\,\text{bps}$).</p>

<table>
  <thead>
    <tr>
      <th>Interface Speed</th>
      <th>Default Cost (Ref: 100 Mbps)</th>
      <th>Modern Cost (Ref: <code>100000</code> / 100 Gbps)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>10 Mbps (Ethernet)</td>
      <td>$\frac{100}{10} = \mathbf{10}$</td>
      <td>$\frac{100000}{10} = \mathbf{10000}$</td>
    </tr>
    <tr>
      <td>100 Mbps (FastEthernet)</td>
      <td>$\frac{100}{100} = \mathbf{1}$</td>
      <td>$\frac{100000}{100} = \mathbf{1000}$</td>
    </tr>
    <tr>
      <td>1 Gbps (GigabitEthernet)</td>
      <td>$\frac{100}{1000} = 0.1 \rightarrow \mathbf{1}$ (Floored)</td>
      <td>$\frac{100000}{1000} = \mathbf{100}$</td>
    </tr>
    <tr>
      <td>10 Gbps (TenGigabitEthernet)</td>
      <td>$\frac{100}{10000} = 0.01 \rightarrow \mathbf{1}$ (Floored)</td>
      <td>$\frac{100000}{10000} = \mathbf{10}$</td>
    </tr>
  </tbody>
</table>

<div class="callout callout-trap">
  <div class="callout-title">The Reference Bandwidth Trap</div>
  <p>Under default settings, 100 Mbps, 1 Gbps, and 10 Gbps all receive an identical OSPF Cost of <strong>1</strong>. To allow OSPF to differentiate higher-speed modern interfaces, you MUST configure: <code>auto-cost reference-bandwidth 100000</code> uniformly on ALL routers in the autonomous system.</p>
</div>

<h2 class="section-header">4. Cisco IOS CLI Master Reference</h2>
<pre><code><span class="cli-comment">! ============================================================================</span>
<span class="cli-comment">! CISCO IOS ENTERPRISE ROUTING (OSPFv2, FLOATING STATIC, ROAS &amp; HSRPv2)</span>
<span class="cli-comment">! ============================================================================</span>

<span class="cli-prompt">HQ-CORE-RTR-01#</span> <span class="cli-cmd">configure terminal</span>

<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-comment">! 1. ROUTER-ON-A-STICK (ROAS) SUBINTERFACES</span>
<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">interface GigabitEthernet0/0/0</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-if)#</span> <span class="cli-cmd">no shutdown</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-if)#</span> <span class="cli-cmd">exit</span>

<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">interface GigabitEthernet0/0/0.10</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-subif)#</span> <span class="cli-cmd">description Data-VLAN10-Gateway</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-subif)#</span> <span class="cli-cmd">encapsulation dot1Q 10</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-subif)#</span> <span class="cli-cmd">ip address 192.168.10.2 255.255.255.0</span>

<span class="cli-comment">! Configure HSRP Version 2 on Subinterface</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-subif)#</span> <span class="cli-cmd">standby version 2</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-subif)#</span> <span class="cli-cmd">standby 10 ip 192.168.10.1</span>         <span class="cli-comment">! Virtual Gateway IP</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-subif)#</span> <span class="cli-cmd">standby 10 priority 110</span>             <span class="cli-comment">! Higher priority for Active</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-subif)#</span> <span class="cli-cmd">standby 10 preempt delay minimum 30</span> <span class="cli-comment">! Preempt with boot delay</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-subif)#</span> <span class="cli-cmd">standby 10 authentication md5 key-string HSRPSecretPass1!</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-subif)#</span> <span class="cli-cmd">exit</span>

<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-comment">! 2. DYNAMIC ROUTING (OSPFv2 SINGLE AREA 0)</span>
<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">router ospf 1</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-router)#</span> <span class="cli-cmd">router-id 1.1.1.1</span>                 <span class="cli-comment">! Deterministic Router ID</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-router)#</span> <span class="cli-cmd">auto-cost reference-bandwidth 10000</span> <span class="cli-comment">! 10 Gbps baseline</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-router)#</span> <span class="cli-cmd">passive-interface default</span>          <span class="cli-comment">! Security: Mute all interfaces</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-router)#</span> <span class="cli-cmd">no passive-interface GigabitEthernet0/0/2</span> <span class="cli-comment">! Enable routing link</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-router)#</span> <span class="cli-cmd">network 10.0.0.0 0.0.0.3 area 0</span>   <span class="cli-comment">! Point-to-point interconnect</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-router)#</span> <span class="cli-cmd">network 192.168.10.0 0.0.0.255 area 0</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-router)#</span> <span class="cli-cmd">default-information originate</span>     <span class="cli-comment">! Disseminate default route</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-router)#</span> <span class="cli-cmd">exit</span>

<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-comment">! 3. PRIMARY DEFAULT ROUTE &amp; FLOATING STATIC BACKUP</span>
<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">ip route 0.0.0.0 0.0.0.0 203.0.113.1</span>         <span class="cli-comment">! Primary ISP (AD = 1)</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">ip route 0.0.0.0 0.0.0.0 198.51.100.1 200</span>    <span class="cli-comment">! Backup Cellular (AD = 200)</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">end</span></code></pre>

<h2 class="section-header">5. Verification & Diagnostics</h2>
<pre><code><span class="cli-prompt">HQ-CORE-RTR-01#</span> <span class="cli-cmd">show ip route</span>
<span class="cli-output">Codes: L - local, C - connected, S - static, R - RIP, M - mobile, B - BGP</span>
<span class="cli-output">       D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area</span>
<span class="cli-output">       Gateway of last resort is 203.0.113.1 to network 0.0.0.0</span>

<span class="cli-highlight">S*    0.0.0.0/0 [1/0] via 203.0.113.1</span>
<span class="cli-output">      10.0.0.0/30 is subnetted, 1 subnets</span>
<span class="cli-output">C        10.0.0.0 is directly connected, GigabitEthernet0/0/2</span>
<span class="cli-output">L        10.0.0.1/32 is directly connected, GigabitEthernet0/0/2</span>
<span class="cli-output">      192.168.10.0/24 is subnetted, 1 subnets</span>
<span class="cli-output">C        192.168.10.0 is directly connected, GigabitEthernet0/0/0.10</span>
<span class="cli-highlight">O     192.168.20.0/24 [110/101] via 10.0.0.2, 00:14:22, GigabitEthernet0/0/2</span>

<span class="cli-prompt">HQ-CORE-RTR-01#</span> <span class="cli-cmd">show ip ospf neighbor</span>
<span class="cli-output">Neighbor ID     Pri   State           Dead Time   Address         Interface</span>
<span class="cli-highlight">2.2.2.2           1   FULL/  -        00:00:33    10.0.0.2        GigabitEthernet0/0/2</span>

<span class="cli-prompt">HQ-CORE-RTR-01#</span> <span class="cli-cmd">show standby brief</span>
<span class="cli-output">                     P indicates configured to PREEMPT.</span>
<span class="cli-output">                     |</span>
<span class="cli-output">Interface   Grp  Pri P State   Active          Standby         Virtual IP</span>
<span class="cli-highlight">Gi0/0/0.10  10   110 P Active  local           192.168.10.3    192.168.10.1</span></code></pre>

<h2 class="section-header">6. Hands-on Packet Tracer Lab Blueprint</h2>
<div class="diagram-box">
+------------------------------------------------------------------------------------+
|                         Lab 3-1: Enterprise OSPF & HSRP Lab                        |
|                                                                                    |
|                      [ Primary ISP ]    [ Backup ISP ]                             |
|                            \\                 /                                    |
|                       Gi0/0/1\\             /Gi0/0/1                               |
|                     [ HQ-RTR-01 ] ======= [ HQ-RTR-02 ]                            |
|                     (Priority 110) Gi0/0/2 (Priority 100)                          |
|                           |                     |                                  |
|                           +----------+----------+                                  |
|                                      | Trunk                                       |
|                                [ 2960 Switch ]                                     |
|                                      |                                             |
|                                  [ PC-01 ]                                         |
|                             IP: 192.168.10.50/24                                   |
|                             Default GW: 192.168.10.1                               |
+------------------------------------------------------------------------------------+
</div>

<p><strong>Step-by-Step Lab Tasks:</strong></p>
<ol>
  <li>Configure subinterfaces on HQ-RTR-01 and HQ-RTR-02 with HSRP Group 10 (Virtual IP: <code>192.168.10.1</code>).</li>
  <li>Set HSRP priority on HQ-RTR-01 to <code>110</code> with <code>preempt</code>; leave HQ-RTR-02 at default <code>100</code>.</li>
  <li>Configure OSPF Area 0 between RTR-01 and RTR-02 across link <code>10.0.0.0/30</code>.</li>
  <li>From PC-01, start a continuous ping to <code>8.8.8.8</code>.</li>
  <li>In Packet Tracer, shut down <code>GigabitEthernet0/0/0</code> on HQ-RTR-01. Observe HSRP state transition: HQ-RTR-02 promotes from <code>Standby</code> to <code>Active</code> within 3 missed hellos (9–10 seconds), and ping resumes automatically.</li>
</ol>

<h2 class="section-header">7. Exam Traps, Troubleshooting Scenarios & Review Questions</h2>

<div class="callout callout-trap">
  <div class="callout-title">Routing & OSPF Exam Traps</div>
  <ul>
    <li><strong>OSPF Hello/Dead Timer Mismatch:</strong> For OSPF neighbors to form an adjacency, Hello and Dead intervals MUST match exactly. On Broadcast networks, defaults are Hello: 10s, Dead: 40s. If mismatched, neighbor stays in <code>INIT</code> or <code>DOWN</code>.</li>
    <li><strong>Area ID and MTU Mismatches:</strong> If interface MTUs do not match between OSPF routers, the adjacency will hang permanently in the <strong><code>EXSTART / EXCHANGE</code></strong> state during Database Description exchange.</li>
    <li><strong>Subnet Mask in OSPF Network Command:</strong> The <code>network</code> command in OSPF requires a <strong>Wildcard Mask</strong> (e.g., <code>0.0.0.255</code>), NOT a standard subnet mask (<code>255.255.255.0</code>).</li>
  </ul>
</div>

<div class="question-box">
  <div class="question-title">Diagnostic Question 1</div>
  <p>A router has four routes in its routing table to reach host 10.1.1.55:<br/>
  1. <code>10.0.0.0/8 [1/0] via 172.16.1.1 (Static)</code><br/>
  2. <code>10.1.0.0/16 [110/20] via 172.16.2.1 (OSPF)</code><br/>
  3. <code>10.1.1.0/24 [90/3000] via 172.16.3.1 (EIGRP)</code><br/>
  4. <code>10.1.1.48/28 [120/4] via 172.16.4.1 (RIP)</code><br/>
  Which path does the router select to forward the packet?</p>
  <div class="question-options">
    A) Static route via 172.16.1.1 because AD is 1.<br/>
    B) EIGRP route via 172.16.3.1 because AD is 90.<br/>
    C) RIP route via 172.16.4.1 because /28 is the longest prefix match.<br/>
    D) OSPF route via 172.16.2.1 because metric is lowest.
  </div>
  <div class="answer-box">
    <span class="answer-badge">Correct Answer: C</span><br/>
    <strong>Technical Explanation:</strong> The Longest Prefix Match rule is Tier 1 in the forwarding decision engine. Prefix <code>/28</code> matches 28 contiguous leading bits of <code>10.1.1.55</code> (range 10.1.1.48–10.1.1.63), which is more specific than /24, /16, or /8. Administrative Distance is only evaluated when prefix lengths are completely identical.
  </div>
</div>
`;
