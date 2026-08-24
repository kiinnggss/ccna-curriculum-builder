// module2.js - Module 2: Network Access, Layer 2 Switching & Wireless
module.exports = `
<h1 class="module-header" id="module-2">Module 2: Network Access, Layer 2 Switching & Wireless</h1>

<div class="diagram-box">
+-----------------------------------------------------------------------------------+
|                        Enterprise Layer 2 Access Topology                         |
|                                                                                   |
|                   [ Core / Distribution Switch: SW-ROOT ]                         |
|                   (Spanning Tree Priority: 4096 / Root Bridge)                    |
|                         /                           \\                             |
|       Port-Channel 1   /                             \\  Port-Channel 2            |
|       (LACP Active)   /                               \\ (LACP Active)             |
|                      v                                 v                          |
|         [ Access Switch: SW-01 ] <----------------- [ Access Switch: SW-02 ]      |
|                                   Port-Channel 3                                  |
|                                   (One Port in Alternate/Discarding Mode)         |
|             |                                             |                       |
|       +-----+-----+                                 +-----+-----+                 |
|       |           |                                 |           |                 |
|    [PC-10]     [AP-01]                           [PC-20]     [IP Phone]           |
|    (Data)      (CAPWAP)                          (Data)      (Voice + PC)         |
+-----------------------------------------------------------------------------------+
</div>

<h2 class="section-header">1. The Intuitive Analogy</h2>
<div class="callout callout-analogy">
  <div class="callout-title">The Secure Corporate Tower & Traffic Flow</div>
  <p>Consider a 50-story corporate skyscraper with diverse departments and security demands:</p>
  <p><strong>1. VLANs (Isolated Floors):</strong> You do not want visitors wandering into the high-security accounting vault. VLANs create separate, soundproof floors within the same physical building. People on Floor 10 (Finance) cannot talk to Floor 20 (Engineering) without passing through security turnstiles (a Router).</p>
  <p><strong>2. 802.1Q Trunks (The Freight Elevator):</strong> When employees travel between corporate buildings, they ride in a single shared elevator. To prevent mixing people up, the elevator attendant tags a colored visitor badge to each person's jacket (802.1Q VLAN Tag) and removes it when they step onto their floor.</p>
  <p><strong>3. Spanning Tree Protocol (Anti-Stampede Doors):</strong> If circular hallway corridors are built without control doors, a panic alarm will cause people to run in endless circles forever, multiplying until the building collapses (Broadcast Storm). STP automatically locks one hallway door (Blocking state) to keep a clean tree-like exit path, and instantly unlocks it if the main path burns down.</p>
  <p><strong>4. EtherChannel (Multi-Lane Expressways):</strong> Rather than hiring a single courier van, you bundle 4 lanes together into a single unified super-freeway (Link Aggregation) that shares the load and keeps moving even if two lanes get flat tires.</p>
</div>

<h2 class="section-header">2. Deep-Dive Technical Theory</h2>

<h3 class="subsection-header">2.1 VLANs & IEEE 802.1Q Encapsulation</h3>
<p>A Virtual Local Area Network (VLAN) creates logically isolated broadcast domains on a single physical switch. By default, all ports belong to VLAN 1.</p>

<div class="diagram-box">
+-----------------------------------------------------------------------------------+
|                        IEEE 802.1Q VLAN Tag (4 Bytes / 32 Bits)                   |
|                                                                                   |
|  +--------------------+-------------------+---------------+--------------------+  |
|  |    TPID (16 bits)  |  Priority (3 bits)| DEI/CFI (1 b) |   VLAN ID (12 bits)|  |
|  |     0x8100         |   802.1p CoS      | Drop Eligible |     0 to 4095      |  |
|  +--------------------+-------------------+---------------+--------------------+  |
+-----------------------------------------------------------------------------------+
</div>

<ul>
  <li><strong>Tag Protocol Identifier (TPID):</strong> 16-bit field fixed at <code>0x8100</code> identifying the frame as 802.1Q tagged.</li>
  <li><strong>Priority Code Point (PCP / 802.1p CoS):</strong> 3-bit field (values 0–7) specifying Layer 2 Quality of Service (e.g., CoS 5 for Voice traffic).</li>
  <li><strong>Drop Eligible Indicator (DEI):</strong> 1-bit flag indicating frame can be dropped during network congestion.</li>
  <li><strong>VLAN Identifier (VID):</strong> 12-bit field allowing $2^{12} = 4096$ total VLANs:
    <ul>
      <li><code>VLAN 0, 4095</code>: Reserved.</li>
      <li><code>VLAN 1</code>: Default system VLAN (carries CDP, DTP, PAgP, VTP, STP BPDUs; cannot be deleted).</li>
      <li><code>VLAN 2 – 1001</code>: Normal range (stored in <code>vlan.dat</code> in Flash memory).</li>
      <li><code>VLAN 1002 – 1005</code>: Legacy Token Ring / FDDI default VLANs.</li>
      <li><code>VLAN 1006 – 4094</code>: Extended range (enterprise routing, stored in <code>running-config</code>).</li>
    </ul>
  </li>
  <li><strong>Native VLAN:</strong> Frames belonging to the Native VLAN (default: VLAN 1) traverse 802.1Q trunks <em>completely untagged</em>. <strong>Security Mandate:</strong> Change the native VLAN on all trunks to an unused dummy VLAN (e.g., VLAN 999) to prevent double-tagging VLAN hopping attacks.</li>
  <li><strong>Voice VLAN:</strong> Allows an access switchport to carry both untagged data from a workstation and 802.1Q CoS-tagged VoIP packets from an auxiliary IP Phone on a single physical cable.</li>
</ul>

<h3 class="subsection-header">2.2 Dynamic Trunking Protocol (DTP)</h3>
<p>DTP is a Cisco proprietary point-to-point protocol that automatically negotiates trunking between switch interfaces.</p>

<table>
  <thead>
    <tr>
      <th>Local Port Mode</th>
      <th>Dynamic Auto</th>
      <th>Dynamic Desirable</th>
      <th>Trunk</th>
      <th>Access</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Dynamic Auto</strong></td>
      <td>Access (No trunk)</td>
      <td><strong>Trunk</strong></td>
      <td><strong>Trunk</strong></td>
      <td>Access</td>
    </tr>
    <tr>
      <td><strong>Dynamic Desirable</strong></td>
      <td><strong>Trunk</strong></td>
      <td><strong>Trunk</strong></td>
      <td><strong>Trunk</strong></td>
      <td>Access</td>
    </tr>
    <tr>
      <td><strong>Trunk</strong></td>
      <td><strong>Trunk</strong></td>
      <td><strong>Trunk</strong></td>
      <td><strong>Trunk</strong></td>
      <td>Mismatch Error</td>
    </tr>
    <tr>
      <td><strong>Access</strong></td>
      <td>Access</td>
      <td>Access</td>
      <td>Mismatch Error</td>
      <td>Access</td>
    </tr>
  </tbody>
</table>

<p><strong>Security Best Practice:</strong> Never use DTP in production. Explicitly configure <code>switchport mode access</code> or <code>switchport mode trunk</code>, and disable negotiation using <code>switchport nonegotiate</code>.</p>

<h3 class="subsection-header">2.3 Spanning Tree Protocol (STP 802.1D vs RSTP 802.1w)</h3>
<p>STP eliminates Layer 2 loops, broadcast storms, and MAC table thrashing by calculating a loop-free spanning tree topology.</p>

<div class="diagram-box">
+-----------------------------------------------------------------------------------+
|                        STP Bridge Identifier (BID) - 8 Bytes                      |
|                                                                                   |
|  +------------------------+-----------------------------+----------------------+  |
|  | Bridge Priority (4 b)  | Sys ID Ext / VLAN ID (12 b) |  Base MAC (48 bits)  |  |
|  | (0 to 61440, step 4096)|      1 to 4094              |  00:1A:2B:3C:4D:5E   |  |
|  +------------------------+-----------------------------+----------------------+  |
+-----------------------------------------------------------------------------------+
</div>

<p><strong>Root Bridge Election Decision Tree:</strong></p>
<ol>
  <li>Lowest <strong>Bridge Priority</strong> (Default is <code>32768</code>). Must be configured in multiples of 4096.</li>
  <li>If priorities tie, the switch with the lowest numerical <strong>Base MAC Address</strong> wins.</li>
</ol>

<table>
  <thead>
    <tr>
      <th>STP Feature</th>
      <th>Legacy STP (IEEE 802.1D)</th>
      <th>Rapid PVST+ (IEEE 802.1w)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Convergence Speed</strong></td>
      <td>Slow (30 to 50 seconds)</td>
      <td>Fast (Sub-second to 2 seconds via Proposal/Agreement handshake)</td>
    </tr>
    <tr>
      <td><strong>Port States</strong></td>
      <td>Blocking &rarr; Listening (15s) &rarr; Learning (15s) &rarr; Forwarding</td>
      <td><strong>Discarding</strong> &rarr; <strong>Learning</strong> &rarr; <strong>Forwarding</strong></td>
    </tr>
    <tr>
      <td><strong>Port Roles</strong></td>
      <td>Root Port, Designated Port, Non-Designated (Blocking)</td>
      <td><strong>Root Port</strong>, <strong>Designated Port</strong>, <strong>Alternate Port</strong> (backup to Root), <strong>Backup Port</strong> (backup to Designated)</td>
    </tr>
  </tbody>
</table>

<p><strong>Standard Path Costs (IEEE 802.1D vs 802.1w Short/Long):</strong></p>
<ul>
  <li>10 Mbps: Cost = 100 (Long: 2,000,000)</li>
  <li>100 Mbps: Cost = 19 (Long: 200,000)</li>
  <li>1 Gbps: Cost = 4 (Long: 20,000)</li>
  <li>10 Gbps: Cost = 2 (Long: 2,000)</li>
</ul>

<p><strong>STP Hardening Toolkit:</strong></p>
<ul>
  <li><strong>PortFast:</strong> Immediately transitions access ports from Discarding to Forwarding, bypassing listening/learning. Configured ONLY on edge ports connected to end hosts.</li>
  <li><strong>BPDU Guard:</strong> If a BPDU frame is received on a PortFast-enabled port, BPDU Guard instantly disables the port, putting it into <code>err-disabled</code> state to prevent rogue switches.</li>
  <li><strong>Root Guard:</strong> Prevents an unauthorized downstream switch from becoming the Root Bridge. If superior BPDUs are received, the port transitions to <code>root-inconsistent</code> state.</li>
  <li><strong>Loop Guard:</strong> Prevents alternate or root ports from becoming designated ports if BPDUs stop arriving due to unidirectional link failures.</li>
</ul>

<h3 class="subsection-header">2.4 Link Aggregation (EtherChannel)</h3>
<p>Bundles up to 8 active physical links into a single logical channel (Port-Channel) to multiply bandwidth and provide instant link redundancy.</p>

<table>
  <thead>
    <tr>
      <th>Protocol</th>
      <th>Standard</th>
      <th>Active Mode</th>
      <th>Passive Mode</th>
      <th>Channel Formation Matrix</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>LACP</strong></td>
      <td>IEEE 802.3ad / 802.3ax (Open)</td>
      <td><code>active</code></td>
      <td><code>passive</code></td>
      <td>Active + Active = <strong>Yes</strong><br/>Active + Passive = <strong>Yes</strong><br/>Passive + Passive = <strong>No</strong></td>
    </tr>
    <tr>
      <td><strong>PAgP</strong></td>
      <td>Cisco Proprietary</td>
      <td><code>desirable</code></td>
      <td><code>auto</code></td>
      <td>Desirable + Desirable = <strong>Yes</strong><br/>Desirable + Auto = <strong>Yes</strong><br/>Auto + Auto = <strong>No</strong></td>
    </tr>
    <tr>
      <td><strong>Static</strong></td>
      <td>Manual (No negotiation)</td>
      <td><code>on</code></td>
      <td><code>on</code></td>
      <td><code>on</code> + <code>on</code> = <strong>Yes</strong> (Risk of loops if miswired)</td>
    </tr>
  </tbody>
</table>

<h3 class="subsection-header">2.5 Enterprise Wireless Architectures</h3>
<ul>
  <li><strong>Autonomous APs (Fat APs):</strong> Standalone access points. Every AP is configured independently with its own RF, security, and VLAN mappings. Does not scale for enterprise.</li>
  <li><strong>Split-MAC Architecture (Lightweight APs + WLC):</strong>
    <ul>
      <li><strong>Control and Provisioning of Wireless Access Points (CAPWAP):</strong> Encapsulates all wireless traffic between AP and Wireless LAN Controller (WLC).
        <ul>
          <li><strong>Control Plane Tunnel:</strong> UDP Port <code>5246</code> (Encrypted via DTLS).</li>
          <li><strong>Data Plane Tunnel:</strong> UDP Port <code>5247</code> (Encapsulates user 802.11 frames).</li>
        </ul>
      </li>
      <li><strong>Split-MAC Function Allocation:</strong>
        <ul>
          <li><em>Lightweight AP Handles Real-Time RF:</em> Beacon transmission, 802.11 frame ACKs, signal strength monitoring, frame queuing.</li>
          <li><em>WLC Handles Control & Processing:</em> Client association, 802.1X/EAP authentication, 802.11 to 802.3 translation, inter-AP roaming, RF power channel assignment (RRM).</li>
        </ul>
      </li>
    </ul>
  </li>
  <li><strong>RF Spectrum & Non-Overlapping Channels:</strong>
    <ul>
      <li><strong>2.4 GHz Band:</strong> 11 channels in North America (20 MHz channels). Only <strong>Channels 1, 6, and 11</strong> do not overlap. High interference.</li>
      <li><strong>5 GHz Band:</strong> Up to 24 non-overlapping 20 MHz channels (UNII-1, UNII-2/DFS, UNII-3). Higher throughput, less wall penetration.</li>
    </ul>
  </li>
  <li><strong>Wireless Security:</strong>
    <ul>
      <li><strong>WPA2-Personal (Pre-Shared Key - PSK):</strong> Uses 4-way handshake with AES-CCMP encryption. Vulnerable to offline dictionary brute force.</li>
      <li><strong>WPA3-Personal (SAE - Simultaneous Authentication of Equals):</strong> Replaces PSK with the Dragonfly handshake (RFC 7664), rendering offline dictionary attacks mathematically impossible.</li>
      <li><strong>WPA2/WPA3-Enterprise (802.1X / EAP):</strong> Integrates with central RADIUS/TACACS+ and Active Directory. Uses Extensible Authentication Protocol (EAP-TLS, PEAP) with individual user credentials.</li>
    </ul>
  </li>
</ul>

<h2 class="section-header">3. Math & Logic Breakdown: Spanning Tree & Port-Channels</h2>

<h3 class="subsection-header">3.1 Priority Increments & Root Bridge Calculation</h3>
<p>Because the 16-bit Priority field is split into a 4-bit Priority and a 12-bit VLAN ID (System ID Extension), the 4 priority bits occupy values $2^{12}, 2^{13}, 2^{14}, 2^{15}$ ($4096, 8192, 16384, 32768$).</p>
$$\text{Total Bridge Priority} = (\text{Configured Multiplier of } 4096) + \text{VLAN ID}$$
<p><em>Example:</em> Switch configured with priority <code>4096</code> on VLAN 10:</p>
$$\text{Calculated Priority} = 4096 + 10 = \mathbf{4106}$$

<h2 class="section-header">4. Cisco IOS CLI Master Reference</h2>
<pre><code><span class="cli-comment">! ============================================================================</span>
<span class="cli-comment">! ENTERPRISE LAYER 2 SWITCHING, STP, TRUNKING &amp; ETHERCHANNEL MASTER CONFIG</span>
<span class="cli-comment">! ============================================================================</span>

<span class="cli-prompt">SW-ROOT#</span> <span class="cli-cmd">configure terminal</span>

<span class="cli-comment">! Step 1: Create Enterprise VLANs</span>
<span class="cli-prompt">SW-ROOT(config)#</span> <span class="cli-cmd">vlan 10</span>
<span class="cli-prompt">SW-ROOT(config-vlan)#</span> <span class="cli-cmd">name Corporate_Data</span>
<span class="cli-prompt">SW-ROOT(config-vlan)#</span> <span class="cli-cmd">vlan 20</span>
<span class="cli-prompt">SW-ROOT(config-vlan)#</span> <span class="cli-cmd">name Voice_VoIP</span>
<span class="cli-prompt">SW-ROOT(config-vlan)#</span> <span class="cli-cmd">vlan 99</span>
<span class="cli-prompt">SW-ROOT(config-vlan)#</span> <span class="cli-cmd">name Management_SVI</span>
<span class="cli-prompt">SW-ROOT(config-vlan)#</span> <span class="cli-cmd">vlan 999</span>
<span class="cli-prompt">SW-ROOT(config-vlan)#</span> <span class="cli-cmd">name Native_Dummy_VLAN</span>
<span class="cli-prompt">SW-ROOT(config-vlan)#</span> <span class="cli-cmd">exit</span>

<span class="cli-comment">! Step 2: Enforce Rapid PVST+ and Set Root Bridge Priorities</span>
<span class="cli-prompt">SW-ROOT(config)#</span> <span class="cli-cmd">spanning-tree mode rapid-pvst</span>
<span class="cli-prompt">SW-ROOT(config)#</span> <span class="cli-cmd">spanning-tree vlan 10,20,99 root primary</span>     <span class="cli-comment">! Sets priority to 24576</span>
<span class="cli-prompt">SW-ROOT(config)#</span> <span class="cli-cmd">spanning-tree portfast default</span>                 <span class="cli-comment">! Globally enables PortFast on access ports</span>
<span class="cli-prompt">SW-ROOT(config)#</span> <span class="cli-cmd">spanning-tree portfast bpduguard default</span>       <span class="cli-comment">! Protects all PortFast ports</span>

<span class="cli-comment">! Step 3: Configure Layer 2 LACP EtherChannel (Ports Gi0/1 and Gi0/2)</span>
<span class="cli-prompt">SW-ROOT(config)#</span> <span class="cli-cmd">interface range GigabitEthernet0/1 - 2</span>
<span class="cli-prompt">SW-ROOT(config-if-range)#</span> <span class="cli-cmd">channel-group 1 mode active</span>          <span class="cli-comment">! LACP Active Negotiation</span>
<span class="cli-prompt">SW-ROOT(config-if-range)#</span> <span class="cli-cmd">exit</span>

<span class="cli-comment">! Step 4: Configure Logical Port-Channel 1 as Hardened Trunk</span>
<span class="cli-prompt">SW-ROOT(config)#</span> <span class="cli-cmd">interface Port-channel 1</span>
<span class="cli-prompt">SW-ROOT(config-if)#</span> <span class="cli-cmd">description Core-Trunk-Uplink-to-SW01</span>
<span class="cli-prompt">SW-ROOT(config-if)#</span> <span class="cli-cmd">switchport trunk encapsulation dot1q</span>        <span class="cli-comment">! Required on older Catalyst 3560/3750</span>
<span class="cli-prompt">SW-ROOT(config-if)#</span> <span class="cli-cmd">switchport mode trunk</span>
<span class="cli-prompt">SW-ROOT(config-if)#</span> <span class="cli-cmd">switchport trunk native vlan 999</span>            <span class="cli-comment">! Secure Native VLAN</span>
<span class="cli-prompt">SW-ROOT(config-if)#</span> <span class="cli-cmd">switchport trunk allowed vlan 10,20,99</span>       <span class="cli-comment">! Restrict allowed VLANs</span>
<span class="cli-prompt">SW-ROOT(config-if)#</span> <span class="cli-cmd">switchport nonegotiate</span>                      <span class="cli-comment">! Disable DTP</span>
<span class="cli-prompt">SW-ROOT(config-if)#</span> <span class="cli-cmd">exit</span>

<span class="cli-comment">! Step 5: Configure Access Port with Voice VLAN (FastEthernet0/10)</span>
<span class="cli-prompt">SW-ROOT(config)#</span> <span class="cli-cmd">interface FastEthernet0/10</span>
<span class="cli-prompt">SW-ROOT(config-if)#</span> <span class="cli-cmd">description User-Workstation-and-Cisco-Phone</span>
<span class="cli-prompt">SW-ROOT(config-if)#</span> <span class="cli-cmd">switchport mode access</span>
<span class="cli-prompt">SW-ROOT(config-if)#</span> <span class="cli-cmd">switchport access vlan 10</span>                  <span class="cli-comment">! Untagged Data VLAN</span>
<span class="cli-prompt">SW-ROOT(config-if)#</span> <span class="cli-cmd">switchport voice vlan 20</span>                   <span class="cli-comment">! 802.1p Tagged Voice VLAN</span>
<span class="cli-prompt">SW-ROOT(config-if)#</span> <span class="cli-cmd">spanning-tree portfast</span>
<span class="cli-prompt">SW-ROOT(config-if)#</span> <span class="cli-cmd">spanning-tree bpduguard enable</span>
<span class="cli-prompt">SW-ROOT(config-if)#</span> <span class="cli-cmd">end</span></code></pre>

<h2 class="section-header">5. Verification & Diagnostics</h2>
<pre><code><span class="cli-prompt">SW-ROOT#</span> <span class="cli-cmd">show interfaces trunk</span>
<span class="cli-output">Port        Mode             Encapsulation  Status        Native vlan</span>
<span class="cli-output">Po1         on               802.1q         trunking      999</span>

<span class="cli-output">Port        Vlans allowed on trunk</span>
<span class="cli-output">Po1         10,20,99</span>

<span class="cli-prompt">SW-ROOT#</span> <span class="cli-cmd">show etherchannel summary</span>
<span class="cli-output">Flags:  D - down        P - bundled in port-channel</span>
<span class="cli-output">        I - stand-alone s - suspended</span>
<span class="cli-output">        H - Hot-standby (LACP only)</span>
<span class="cli-output">        R - Layer3      S - Layer2</span>
<span class="cli-output">Group  Port-channel  Protocol    Ports</span>
<span class="cli-output">------+-------------+-----------+-----------------------------------------------</span>
<span class="cli-highlight">1      Po1(SU)         LACP      Gi0/1(P)    Gi0/2(P)</span>
<span class="cli-comment">! Note: 'SU' indicates Layer 2 (S) and In Use (U). '(P)' indicates properly bundled.</span>

<span class="cli-prompt">SW-ROOT#</span> <span class="cli-cmd">show spanning-tree vlan 10</span>
<span class="cli-output">VLAN0010</span>
<span class="cli-output">  Spanning tree enabled protocol rstp</span>
<span class="cli-output">  Root ID    Priority    24586</span>
<span class="cli-output">             Address     0001.9654.1200</span>
<span class="cli-highlight">             This bridge is the root</span>
<span class="cli-output">             Hello Time   2 sec  Max Age 20 sec  Forward Delay 15 sec</span>

<span class="cli-output">Interface           Role Sts Cost      Prio.Nbr Type</span>
<span class="cli-output">------------------- ---- --- --------- -------- --------------------------------</span>
<span class="cli-output">Po1                 Desg FWD 3         128.65   P2p</span></code></pre>

<h2 class="section-header">6. Hands-on Packet Tracer Lab Blueprint</h2>
<div class="diagram-box">
+------------------------------------------------------------------------------------+
|                         Lab 2-1: Redundant Triangle Topology                       |
|                                                                                    |
|                                [ SW-ROOT ]                                         |
|                                /         \\                                        |
|                     (Po1 LACP)/           \\(Po2 LACP)                             |
|                              v             v                                       |
|                          [ SW-01 ] ======= [ SW-02 ]                               |
|                                    (Po3 LACP)                                      |
+------------------------------------------------------------------------------------+
</div>

<p><strong>Step-by-Step Lab Tasks:</strong></p>
<ol>
  <li>Place 3 Cisco 2960 switches. Cable two Gigabit links between each pair (6 links total).</li>
  <li>Bundle each pair into LACP channels: SW-ROOT to SW-01 (Po1), SW-ROOT to SW-02 (Po2), SW-01 to SW-02 (Po3) using <code>channel-group X mode active</code>.</li>
  <li>Configure all Port-Channels as 802.1Q Trunks with Native VLAN 999.</li>
  <li>Execute <code>spanning-tree vlan 10,20,99 root primary</code> on SW-ROOT.</li>
  <li>Execute <code>show spanning-tree</code> across all switches and verify that SW-ROOT has all ports in <strong>Designated / Forwarding</strong> status, while SW-02 has one Port-Channel in <strong>Alternate / Discarding</strong> status.</li>
</ol>

<h2 class="section-header">7. Exam Traps, Troubleshooting Scenarios & Review Questions</h2>

<div class="callout callout-trap">
  <div class="callout-title">Layer 2 Troubleshooting Traps</div>
  <ul>
    <li><strong>EtherChannel Parameter Mismatch:</strong> If physical interfaces bundled into a Port-Channel have differing speeds, duplex settings, native VLANs, or allowed VLAN lists, the port channel will suspend the mismatched ports (<code>Gi0/1(s)</code> in <code>show etherchannel summary</code>).</li>
    <li><strong>PortFast on Switch-to-Switch Links:</strong> Enabling PortFast on a trunk link between switches disables the loop detection hold-down timers, causing instant catastrophic broadcast storms if a loop is introduced.</li>
    <li><strong>Native VLAN Mismatch:</strong> If SW1 has native VLAN 1 and SW2 has native VLAN 999, CDP will alert <code>%CDP-4-NATIVE_VLAN_MISMATCH</code> and traffic from VLAN 1 will leak into VLAN 999.</li>
  </ul>
</div>

<div class="question-box">
  <div class="question-title">Diagnostic Question 1</div>
  <p>An administrator configures two switches connected via interfaces Gi0/1 and Gi0/2. On Switch A, the mode is set to <code>channel-group 1 mode desirable</code>. Which command must be entered on Switch B to form a PAgP EtherChannel?</p>
  <div class="question-options">
    A) channel-group 1 mode active<br/>
    B) channel-group 1 mode passive<br/>
    C) channel-group 1 mode auto<br/>
    D) channel-group 1 mode on
  </div>
  <div class="answer-box">
    <span class="answer-badge">Correct Answer: C</span><br/>
    <strong>Technical Explanation:</strong> PAgP uses <code>desirable</code> and <code>auto</code> modes. <code>desirable</code> actively initiates negotiation, while <code>auto</code> passively waits. An EtherChannel forms between Desirable-Desirable and Desirable-Auto. (Active/Passive belong to LACP, and <code>on</code> is static).
  </div>
</div>
`;
