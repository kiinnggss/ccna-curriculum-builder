// module4.js - Module 4: IP Services & Network Management
module.exports = `
<h1 class="module-header" id="module-4">Module 4: IP Services & Network Management</h1>

<div class="diagram-box">
+-----------------------------------------------------------------------------------+
|                        Enterprise IP Services Architecture                        |
|                                                                                   |
|  [ Internal LAN Hosts ]        [ Edge Gateway Router ]          [ Public Internet ]|
|  192.168.10.0/24               (PAT / NAT Overload)             203.0.113.1        |
|  Inside Local                  Inside Global                    Outside Global     |
|                                                                                   |
|  +--------------------+        +---------------------+          +---------------+  |
|  | Host: 192.168.10.50| ====>  | NAT Translation     | =======> | Web Server:   |  |
|  | Port: 54321        |        | 203.0.113.1:54321   |          | 93.184.216.34 |  |
|  +--------------------+        +---------------------+          | Port: 443     |  |
|                                                                 +---------------+  |
|  [ Management Plane Services ]                                                     |
|  - DHCP Server / Relay (UDP 67/68)                                                |
|  - NTP Time Client / Server (UDP 123 - Stratum 1/2)                                |
|  - SNMPv3 Telemetry (UDP 161/162 - AuthPriv AES-128)                              |
|  - Syslog Daemon (UDP 514 - Severity 0-7 Logging)                                 |
|  - Quality of Service (QoS MQC - DSCP EF 46 for VoIP LLQ)                         |
+-----------------------------------------------------------------------------------+
</div>

<h2 class="section-header">1. The Intuitive Analogy</h2>
<div class="callout callout-analogy">
  <div class="callout-title">The Grand International Luxury Hotel</div>
  <p>Consider running a 1,000-room luxury hotel:</p>
  <p><strong>1. Port Address Translation / PAT (The Hotel PBX Telephone System):</strong> The hotel only pays for 1 public external phone number. When guests in Rooms 101, 205, and 812 call outside, the PBX switchboard routes all calls through the single main line and assigns unique extension numbers (Port Numbers) so incoming replies reach the exact correct room.</p>
  <p><strong>2. DHCP & Relay (The Automated Check-In Desk):</strong> As guests arrive, the front desk assigns them an available room key, Wi-Fi password, and hotel map (IP, Subnet Mask, Gateway, DNS). If guests arrive at an auxiliary annex building, an usher (<strong>DHCP Relay Agent</strong>) delivers their request across town to the main hotel desk.</p>
  <p><strong>3. NTP (The Synchronized Grand Clock Tower):</strong> If every department runs on slightly different clocks, wake-up calls and kitchen reservations fail. The hotel synchronizes all clocks to the national atomic clock tower (Stratum 0/1).</p>
  <p><strong>4. QoS (The Emergency Siren vs. Delivery Carts):</strong> When an ambulance arrives at the hotel gate, security opens a dedicated priority siren lane (Low Latency Queuing for Voice) while standard laundry trucks wait in the back alley (Best-Effort data).</p>
</div>

<h2 class="section-header">2. Deep-Dive Technical Theory</h2>

<h3 class="subsection-header">2.1 Network Address Translation (NAT) Terminology & Types</h3>
<p>NAT (RFC 3022) conserves IPv4 address space by mapping private RFC 1918 addresses to globally routable public IPs.</p>

<div class="diagram-box">
+-----------------------------------------------------------------------------------+
|                        NAT 4-Address Architecture Matrix                          |
|                                                                                   |
|  Inside Local    : Private IP of inside host (e.g., 192.168.10.50)                |
|  Inside Global   : Public IP representing inside host to outside (203.0.113.1)    |
|  Outside Local   : Destination IP as seen by inside network (198.51.100.5)        |
|  Outside Global  : Actual public IP assigned to destination host (198.51.100.5)   |
+-----------------------------------------------------------------------------------+
</div>

<ul>
  <li><strong>Static NAT:</strong> One-to-one (1:1) mapping between a private IP and a permanent public IP. Used for inbound enterprise web/mail servers.</li>
  <li><strong>Dynamic NAT:</strong> Many-to-many (M:N) mapping from a pool of public IPs. If the pool is exhausted, subsequent outbound sessions are dropped.</li>
  <li><strong>Port Address Translation (PAT / NAT Overload):</strong> Many-to-one (M:1) mapping. Thousands of internal private hosts share a single public IP address. The router multiplexes traffic using unique Layer 4 Source Port numbers (16-bit field allows $\approx 64,000$ concurrent tracking sessions per public IP).</li>
</ul>

<h3 class="subsection-header">2.2 Dynamic Host Configuration Protocol (DHCP) & Relay</h3>
<p>DHCP operates over UDP ports <code>67</code> (Server) and <code>68</code> (Client) via the 4-step <strong>DORA</strong> lifecycle:</p>

<div class="diagram-box">
[ Client ] ------------------ Discover (Broadcast) -----------------> [ DHCP Server ]
           <------------------- Offer (Unicast/Bcast) ---------------
           ------------------- Request (Broadcast) ------------------>
           <----------------- Acknowledge (Unicast/Bcast) -----------
</div>

<ul>
  <li><strong>Discover:</strong> Client broadcasts <code>255.255.255.255</code> from source <code>0.0.0.0</code> looking for an available DHCP server.</li>
  <li><strong>Offer:</strong> Server reserves an IP and unicasts/broadcasts proposed IP, subnet mask, default gateway, and DNS servers.</li>
  <li><strong>Request:</strong> Client broadcasts acceptance of the offer so other DHCP servers can release their reserved unselected offers.</li>
  <li><strong>Acknowledge (ACK):</strong> Server commits the binding to its database and assigns lease timers (T1 renewal at 50%, T2 rebinding at 87.5%).</li>
  <li><strong>DHCP Relay Agent (<code>ip helper-address</code>):</strong> Routers drop Layer 3 broadcasts by default. When an access router interface receives a DHCP Discover broadcast on a client subnet, <code>ip helper-address &lt;Server_IP&gt;</code> converts the broadcast into a directed Layer 3 unicast packet sent straight to the central DHCP server. It forwards 8 UDP broadcast services: Port 37 (Time), 49 (TACACS), 53 (DNS), 67/68 (BOOTP/DHCP), 69 (TFTP), 137 (NetBIOS Name), 138 (NetBIOS Datagram).</li>
</ul>

<h3 class="subsection-header">2.3 Network Time Protocol (NTP) Hierarchy</h3>
<p>NTP (UDP Port <code>123</code>) synchronizes network clocks across hierarchical <strong>Stratum</strong> levels (0 to 15):</p>
<ul>
  <li><strong>Stratum 0:</strong> High-precision physical atomic cesium clocks or GPS satellites. (Cannot be attached directly to a network).</li>
  <li><strong>Stratum 1:</strong> Primary network time servers directly connected via physical serial cables to Stratum 0 devices.</li>
  <li><strong>Stratum 2:</strong> Servers that synchronize over the network from Stratum 1 servers. (Clients sync from Stratum 2 &rarr; Stratum 3, etc.).</li>
  <li><strong>Stratum 16:</strong> Synchronized connection lost / invalid clock source. Traffic rejected.</li>
</ul>

<h3 class="subsection-header">2.4 Network Telemetry: Syslog & SNMP</h3>

<h4 class="subsubsection-header">Syslog Severity Levels (0–7)</h4>
<p>Syslog (UDP Port <code>514</code>) formats log messages as: <code>%FACILITY-SEVERITY-MNEMONIC: Message-text</code>.</p>

<table>
  <thead>
    <tr>
      <th>Level</th>
      <th>Severity Name</th>
      <th>Operational Definition & Example Trigger</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>0</strong></td>
      <td>Emergency</td>
      <td>System completely unusable; kernel panic or total hardware failure.</td>
    </tr>
    <tr>
      <td><strong>1</strong></td>
      <td>Alert</td>
      <td>Immediate action required; core database corruption or ISP uplink severed.</td>
    </tr>
    <tr>
      <td><strong>2</strong></td>
      <td>Critical</td>
      <td>Critical condition; primary hardware component failure (e.g., redundant PSU failed).</td>
    </tr>
    <tr>
      <td><strong>3</strong></td>
      <td>Error</td>
      <td>Error condition; interface transceivers reporting loss of signal.</td>
    </tr>
    <tr>
      <td><strong>4</strong></td>
      <td>Warning</td>
      <td>Warning condition; memory utilization exceeds 85%, high CPU threshold.</td>
    </tr>
    <tr>
      <td><strong>5</strong></td>
      <td>Notice</td>
      <td>Normal but significant event; interface transitioned UP or DOWN, OSPF adjacency formed.</td>
    </tr>
    <tr>
      <td><strong>6</strong></td>
      <td>Informational</td>
      <td>Normal operational message; user logged into CLI, ACL permit log.</td>
    </tr>
    <tr>
      <td><strong>7</strong></td>
      <td>Debugging</td>
      <td>Detailed diagnostics generated by active <code>debug</code> CLI commands.</td>
    </tr>
  </tbody>
</table>
<p><em>Mnemonic:</em> <strong>E</strong>very <strong>A</strong>wesome <strong>C</strong>isco <strong>E</strong>ngineer <strong>W</strong>ill <strong>N</strong>eed <strong>I</strong>ce <strong>D</strong>rinks.</p>

<h4 class="subsubsection-header">SNMPv1/v2c vs. SNMPv3</h4>
<ul>
  <li><strong>SNMPv1 / SNMPv2c:</strong> Uses cleartext Community Strings (Read-Only / Read-Write). Vulnerable to packet sniffing.</li>
  <li><strong>SNMPv3 Security Models (USM):</strong>
    <ul>
      <li><code>noAuthNoPriv</code>: Username matching only; no authentication hash, no encryption.</li>
      <li><code>authNoPriv</code>: Message authentication via HMAC-MD5 or HMAC-SHA; no packet encryption.</li>
      <li><code>authPriv</code>: Full enterprise security. HMAC-SHA authentication + AES-128 / AES-256 encryption.</li>
    </ul>
  </li>
</ul>

<h3 class="subsection-header">2.5 Quality of Service (QoS) Architecture</h3>

<table>
  <thead>
    <tr>
      <th>Traffic Category</th>
      <th>Max One-Way Latency</th>
      <th>Max Jitter (Delay Variation)</th>
      <th>Max Packet Loss</th>
      <th>Bandwidth Demand</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>VoIP Voice (Audio)</strong></td>
      <td>&le; 150 ms</td>
      <td>&le; 30 ms</td>
      <td>&le; 1%</td>
      <td>Low (32 to 128 kbps, constant bit rate)</td>
    </tr>
    <tr>
      <td><strong>Interactive Video</strong></td>
      <td>&le; 200 to 400 ms</td>
      <td>&le; 30 to 50 ms</td>
      <td>&le; 0.1% to 1%</td>
      <td>High (1 Mbps to 20 Mbps+, variable burst)</td>
    </tr>
    <tr>
      <td><strong>Best-Effort Data</strong></td>
      <td>Non-critical</td>
      <td>Non-critical</td>
      <td>TCP retransmission handles loss</td>
      <td>Elastic (Consumes remaining available bandwidth)</td>
    </tr>
  </tbody>
</table>

<p><strong>Classification & Marking Standards:</strong></p>
<ul>
  <li><strong>Layer 2: 802.1p CoS (3 bits):</strong> Values 0–7 within the 802.1Q tag. CoS 5 = Voice, CoS 3 = Call Signaling, CoS 0 = Best Effort.</li>
  <li><strong>Layer 3: DSCP (Differentiated Services Code Point - 6 bits / 64 values):</strong>
    <ul>
      <li><code>Default / CS0</code>: Best Effort (DSCP 0).</li>
      <li><code>Expedited Forwarding (EF)</code>: <strong>DSCP 46</strong> (Binary <code>101110</code>). Dedicated strictly for real-time Voice payload.</li>
      <li><code>Assured Forwarding (AF)</code>: 4 classes, 3 drop precedences (e.g., AF41 = DSCP 34, AF42 = DSCP 36, AF43 = DSCP 38).</li>
    </ul>
  </li>
</ul>

<p><strong>Congestion Management & Avoidance:</strong></p>
<ul>
  <li><strong>Queuing Algorithms:</strong>
    <ul>
      <li><em>FIFO (First In First Out):</em> Default; no prioritization.</li>
      <li><em>CBWFQ (Class-Based Weighted Fair Queuing):</em> Guarantees bandwidth percentages to distinct classes.</li>
      <li><em>LLQ (Low Latency Queuing):</em> Adds a <strong>Strict Priority Queue</strong> to CBWFQ for DSCP EF Voice packets, guaranteeing immediate scheduling ahead of all data queues.</li>
    </ul>
  </li>
  <li><strong>Traffic Conditioning:</strong>
    <ul>
      <li><em>Policing:</em> Drops or re-marks packets that exceed a traffic rate. Generates a sharp, rigid traffic profile.</li>
      <li><em>Shaping:</em> Buffers excess packets in software queues to smooth traffic bursts into an even flow.</li>
    </ul>
  </li>
</ul>

<h2 class="section-header">3. Math & Logic Breakdown: DSCP AF Formulas</h2>
<p>Assured Forwarding uses the format <strong>$\text{AF}_{XY}$</strong> where $X = \text{Class (1--4)}$ and $Y = \text{Drop Precedence (1--3)}$:</p>
$$\text{Decimal DSCP Value} = 8X + 2Y$$
<p><em>Example: Calculate DSCP for $\text{AF}_{32}$ (Class 3, Medium Drop Precedence):</em></p>
$$\text{DSCP} = (8 \times 3) + (2 \times 2) = 24 + 4 = \mathbf{28} \quad (\text{Binary: } 011100_2)$$

<h2 class="section-header">4. Cisco IOS CLI Master Reference</h2>
<pre><code><span class="cli-comment">! ============================================================================</span>
<span class="cli-comment">! CISCO IOS IP SERVICES, NAT/PAT, DHCP, NTP, SYSLOG &amp; QOS MASTER CONFIG</span>
<span class="cli-comment">! ============================================================================</span>

<span class="cli-prompt">HQ-EDGE-RTR-01#</span> <span class="cli-cmd">configure terminal</span>

<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-comment">! 1. DHCP SERVER &amp; EXCLUSIONS</span>
<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config)#</span> <span class="cli-cmd">ip dhcp excluded-address 192.168.10.1 192.168.10.10</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config)#</span> <span class="cli-cmd">ip dhcp pool CORPORATE_LAN_POOL</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(dhcp-config)#</span> <span class="cli-cmd">network 192.168.10.0 255.255.255.0</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(dhcp-config)#</span> <span class="cli-cmd">default-router 192.168.10.1</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(dhcp-config)#</span> <span class="cli-cmd">dns-server 8.8.8.8 1.1.1.1</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(dhcp-config)#</span> <span class="cli-cmd">domain-name enterprise.internal</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(dhcp-config)#</span> <span class="cli-cmd">lease 7 0 0</span>                     <span class="cli-comment">! 7 Days lease</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(dhcp-config)#</span> <span class="cli-cmd">option 150 ip 192.168.10.5</span>         <span class="cli-comment">! Cisco TFTP Server for IP Phones</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(dhcp-config)#</span> <span class="cli-cmd">exit</span>

<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-comment">! 2. PORT ADDRESS TRANSLATION (PAT / NAT OVERLOAD)</span>
<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config)#</span> <span class="cli-cmd">interface GigabitEthernet0/0/0</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config-if)#</span> <span class="cli-cmd">ip nat inside</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config-if)#</span> <span class="cli-cmd">exit</span>

<span class="cli-prompt">HQ-EDGE-RTR-01(config)#</span> <span class="cli-cmd">interface GigabitEthernet0/0/1</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config-if)#</span> <span class="cli-cmd">ip nat outside</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config-if)#</span> <span class="cli-cmd">exit</span>

<span class="cli-prompt">HQ-EDGE-RTR-01(config)#</span> <span class="cli-cmd">ip access-list standard NAT_PERMIT_ACL</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config-std-nacl)#</span> <span class="cli-cmd">permit 192.168.10.0 0.0.0.255</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config-std-nacl)#</span> <span class="cli-cmd">exit</span>

<span class="cli-prompt">HQ-EDGE-RTR-01(config)#</span> <span class="cli-cmd">ip nat inside source list NAT_PERMIT_ACL interface GigabitEthernet0/0/1 overload</span>

<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-comment">! 3. NTP SYNCHRONIZATION WITH AUTHENTICATION</span>
<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config)#</span> <span class="cli-cmd">ntp authenticate</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config)#</span> <span class="cli-cmd">ntp authentication-key 1 md5 NTPMasterSecretPass1!</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config)#</span> <span class="cli-cmd">ntp trusted-key 1</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config)#</span> <span class="cli-cmd">ntp server 216.239.35.0 key 1 prefer</span>   <span class="cli-comment">! Public Stratum 1 Time Server</span>

<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-comment">! 4. SECURE SNMPv3 (AuthPriv USM MODEL)</span>
<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config)#</span> <span class="cli-cmd">snmp-server view SNMP_READ_VIEW iso included</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config)#</span> <span class="cli-cmd">snmp-server group SECURE_NMS_GRP v3 priv read SNMP_READ_VIEW</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config)#</span> <span class="cli-cmd">snmp-server user nmsadmin SECURE_NMS_GRP v3 auth sha AuthPass123! priv aes 128 PrivPass123!</span>

<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-comment">! 5. REMOTE SYSLOG LOGGING</span>
<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config)#</span> <span class="cli-cmd">logging host 192.168.10.100</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config)#</span> <span class="cli-cmd">logging trap informational</span>              <span class="cli-comment">! Send Severity 0-6 to Syslog Server</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config)#</span> <span class="cli-cmd">logging source-interface GigabitEthernet0/0/0</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config)#</span> <span class="cli-cmd">service timestamps log datetime msec</span>

<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-comment">! 6. MODULAR QUALITY OF SERVICE CLI (MQC) FOR VOIP LLQ</span>
<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config)#</span> <span class="cli-cmd">class-map match-any VOICE_TRAFFIC_CLASS</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config-cmap)#</span> <span class="cli-cmd">match dscp ef</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config-cmap)#</span> <span class="cli-cmd">match ip precedence 5</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config-cmap)#</span> <span class="cli-cmd">exit</span>

<span class="cli-prompt">HQ-EDGE-RTR-01(config)#</span> <span class="cli-cmd">policy-map WAN_EDGE_QOS_POLICY</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config-pmap)#</span> <span class="cli-cmd">class VOICE_TRAFFIC_CLASS</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config-pmap-c)#</span> <span class="cli-cmd">priority percent 30</span>              <span class="cli-comment">! Strict Priority Queue (LLQ)</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config-pmap-c)#</span> <span class="cli-cmd">exit</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config-pmap)#</span> <span class="cli-cmd">class class-default</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config-pmap-c)#</span> <span class="cli-cmd">fair-queue</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config-pmap-c)#</span> <span class="cli-cmd">exit</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config-pmap)#</span> <span class="cli-cmd">exit</span>

<span class="cli-prompt">HQ-EDGE-RTR-01(config)#</span> <span class="cli-cmd">interface GigabitEthernet0/0/1</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config-if)#</span> <span class="cli-cmd">service-policy output WAN_EDGE_QOS_POLICY</span>
<span class="cli-prompt">HQ-EDGE-RTR-01(config-if)#</span> <span class="cli-cmd">end</span></code></pre>

<h2 class="section-header">5. Verification & Diagnostics</h2>
<pre><code><span class="cli-prompt">HQ-EDGE-RTR-01#</span> <span class="cli-cmd">show ip nat translations</span>
<span class="cli-output">Pro Inside global          Inside local           Outside local         Outside global</span>
<span class="cli-highlight">tcp 203.0.113.1:54321      192.168.10.50:54321    93.184.216.34:443     93.184.216.34:443</span>
<span class="cli-output">udp 203.0.113.1:60112      192.168.10.52:60112    8.8.8.8:53            8.8.8.8:53</span>

<span class="cli-prompt">HQ-EDGE-RTR-01#</span> <span class="cli-cmd">show ip dhcp binding</span>
<span class="cli-output">IP address       Client-ID/Hardware address     Lease expiration        Type</span>
<span class="cli-output">192.168.10.11    0100.5079.6668.00              Aug 24 2026 02:15 PM    Automatic</span>

<span class="cli-prompt">HQ-EDGE-RTR-01#</span> <span class="cli-cmd">show ntp status</span>
<span class="cli-highlight">Clock is synchronized, stratum 2, reference is 216.239.35.0</span>
<span class="cli-output">nominal freq is 250.0000 Hz, actual freq is 249.9990 Hz, precision is 2**18</span>
<span class="cli-output">reference time is E8D3921B.432B1A00 (14:32:05.262 UTC Mon Aug 17 2026)</span></code></pre>

<h2 class="section-header">6. Hands-on Packet Tracer Lab Blueprint</h2>
<div class="diagram-box">
+------------------------------------------------------------------------------------+
|                         Lab 4-1: Edge PAT, DHCP & Relay Lab                        |
|                                                                                    |
|  [ Branch PC-01 ]                                             [ Central Services ] |
|  DHCP Client                                                  Syslog / NTP Server  |
|         |                                                             |            |
|         v                                                             v            |
|  [ Branch Switch ] ---> [ Branch RTR ] ===== [ HQ Core RTR ] ---> [ HQ Switch ]     |
|   (VLAN 10)             Gi0/0 (Helper)       (DHCP Server)                         |
|                         ip helper-address                                          |
|                         172.16.1.1                                                 |
+------------------------------------------------------------------------------------+
</div>

<p><strong>Step-by-Step Lab Tasks:</strong></p>
<ol>
  <li>Configure HQ Core RTR as DHCP Server for Branch Subnet <code>192.168.10.0/24</code>.</li>
  <li>Configure Branch RTR interface <code>GigabitEthernet0/0</code> with IP <code>192.168.10.1/24</code> and command <code>ip helper-address 172.16.1.1</code>.</li>
  <li>Open Branch PC-01, set IP Configuration to <strong>DHCP</strong>. Verify that PC-01 receives an IP address in the <code>192.168.10.X</code> range across the routed boundary.</li>
  <li>Configure PAT Overload on HQ Core Router's WAN interface. Verify outbound connectivity from PC-01 to Public Web Server.</li>
</ol>

<h2 class="section-header">7. Exam Traps, Troubleshooting Scenarios & Review Questions</h2>

<div class="callout callout-trap">
  <div class="callout-title">IP Services Traps</div>
  <ul>
    <li><strong>Forgetting 'overload' Keyword:</strong> If you configure <code>ip nat inside source list 1 interface Gi0/0/1</code> without the trailing keyword <strong><code>overload</code></strong>, the router performs Dynamic NAT instead of PAT. The very first host consumes the single public IP and all other hosts are completely blocked.</li>
    <li><strong>Inverted NAT Interfaces:</strong> Assigning <code>ip nat inside</code> to the Internet port and <code>ip nat outside</code> to the LAN port breaks NAT translation and halts traffic.</li>
    <li><strong>DHCP Exclusion Range Placement:</strong> <code>ip dhcp excluded-address</code> must be entered in <em>Global Configuration Mode</em>, NOT within the <code>dhcp-config</code> sub-mode.</li>
  </ul>
</div>

<div class="question-box">
  <div class="question-title">Diagnostic Question 1</div>
  <p>Which DSCP marking value represents Expedited Forwarding (EF) for voice payload traffic?</p>
  <div class="question-options">
    A) DSCP 0<br/>
    B) DSCP 24<br/>
    C) DSCP 34<br/>
    D) DSCP 46
  </div>
  <div class="answer-box">
    <span class="answer-badge">Correct Answer: D</span><br/>
    <strong>Technical Explanation:</strong> Expedited Forwarding (EF) is defined in RFC 3246 with binary value <code>101110</code>, which equals decimal <strong>46</strong> (equivalent to legacy IP Precedence 5). It is used to direct voice packets into the strict Low Latency Queue (LLQ).
  </div>
</div>
`;
