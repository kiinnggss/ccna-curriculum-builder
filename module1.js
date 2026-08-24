// module1.js - Module 1: Network Fundamentals & The Data Flow Life Cycle
module.exports = `
<h1 class="module-header" id="module-1">Module 1: Network Fundamentals & The Data Flow Life Cycle</h1>

<div class="diagram-box">
+-----------------------------------------------------------------------------------+
|                        OSI 7-Layer vs. TCP/IP Protocol Stacks                     |
|                                                                                   |
|      OSI Reference Model             TCP/IP Conceptual Model       PDU Entity     |
|  +-------------------------+       +-------------------------+    +------------+  |
|  | 7. Application          | ----> |                         |    |            |  |
|  | 6. Presentation         | ----> | Application             | -> | Data       |  |
|  | 5. Session              | ----> | (HTTP, SSH, DNS, DHCP)  |    |            |  |
|  +-------------------------+       +-------------------------+    +------------+  |
|  | 4. Transport            | ----> | Transport (TCP / UDP)   | -> | Segment    |  |
|  +-------------------------+       +-------------------------+    +------------+  |
|  | 3. Network              | ----> | Internet (IPv4 / IPv6)  | -> | Packet     |  |
|  +-------------------------+       +-------------------------+    +------------+  |
|  | 2. Data Link            | ----> | Network Access          | -> | Frame      |  |
|  | 1. Physical             | ----> | (Ethernet, 802.11, PHY) | -> | Bits       |  |
|  +-------------------------+       +-------------------------+    +------------+  |
+-----------------------------------------------------------------------------------+
</div>

<h2 class="section-header">1. The Intuitive Analogy</h2>
<div class="callout callout-analogy">
  <div class="callout-title">The International Bespoke Parcel Delivery System</div>
  <p>Imagine you run a luxury watch manufacturing studio in London and must send a custom chronometer to a customer in Kyoto, Japan:</p>
  <p><strong>1. Data (Layers 7, 6, 5):</strong> You craft the watch (Application), pack it into a cushioned velvet box with Japanese user manuals (Presentation format/encryption), and stamp your business order ID to maintain transaction tracking (Session).</p>
  <p><strong>2. Segment (Layer 4 - Transport):</strong> The courier assigns a registered tracking number with signature-on-delivery guarantees (TCP) or standard unverified shipping (UDP). It defines specific intake/delivery department room numbers (Port Numbers).</p>
  <p><strong>3. Packet (Layer 3 - Network):</strong> The parcel is enclosed in an international shipping envelope stamped with the globally unique Postal Codes and Street Addresses: Origin London, Destination Kyoto (Source and Destination IP Addresses). Global sorting hubs (Routers) inspect this address to direct the package between nations.</p>
  <p><strong>4. Frame (Layer 2 - Data Link):</strong> To move the package between intermediate waypoints (Studio &rarr; Van &rarr; Heathrow Airport &rarr; Haneda Airport &rarr; Kyoto Depot), local courier labels (MAC Addresses) are attached and replaced at every leg of the journey.</p>
  <p><strong>5. Bits (Layer 1 - Physical):</strong> The physical movement of the truck tires across asphalt or the jet engine propulsion through the air (Photons over fiber or electrical voltages over copper).</p>
</div>

<h2 class="section-header">2. Deep-Dive Technical Theory</h2>

<h3 class="subsection-header">2.1 Protocol Stacks & Layer 4 Transport Mechanics</h3>
<p>Network communication relies on two complementary architectural frameworks: the 7-Layer OSI Model and the 4-Layer TCP/IP Model.</p>

<table>
  <thead>
    <tr>
      <th>Layer</th>
      <th>OSI Name</th>
      <th>TCP/IP Layer</th>
      <th>PDU Entity</th>
      <th>Primary Protocols & Identifiers</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>7</td>
      <td>Application</td>
      <td rowspan="3">Application</td>
      <td rowspan="3">Data</td>
      <td>HTTP, HTTPS, SSH, Telnet, DNS, DHCP, SNMP, NTP, FTP, TFTP</td>
    </tr>
    <tr>
      <td>6</td>
      <td>Presentation</td>
      <td>Data formatting, ASCII, UTF-8, TLS/SSL encryption, JPEG, JSON</td>
    </tr>
    <tr>
      <td>5</td>
      <td>Session</td>
      <td>RPC, NetBIOS, session checkpointing, duplex synchronization</td>
    </tr>
    <tr>
      <td>4</td>
      <td>Transport</td>
      <td>Transport</td>
      <td>Segment</td>
      <td>TCP (Connection-oriented, 3-way handshake, retransmission), UDP (Connectionless, low-latency, best-effort), Port numbers</td>
    </tr>
    <tr>
      <td>3</td>
      <td>Network</td>
      <td>Internet</td>
      <td>Packet</td>
      <td>IPv4, IPv6, ICMP, ICMPv6, IPsec, OSPF, EIGRP, BGP; Logical IP Addressing</td>
    </tr>
    <tr>
      <td>2</td>
      <td>Data Link</td>
      <td rowspan="2">Network Access</td>
      <td>Frame</td>
      <td>Ethernet (802.3), Wi-Fi (802.11), 802.1Q VLAN trunking, HDLC, PPP; 48-bit MAC Addresses</td>
    </tr>
    <tr>
      <td>1</td>
      <td>Physical</td>
      <td>Bits</td>
      <td>Cat6 UTP, SMF/MMF optical pulses, RF radio waves, electrical signaling</td>
    </tr>
  </tbody>
</table>

<h3 class="subsection-header">2.2 Layer 4 Port Numbers Reference</h3>
<p>Port numbers are 16-bit binary integers (range: 0 to 65,535) divided into three IANA ranges:</p>
<ul>
  <li><strong>Well-Known Ports (0 – 1,023):</strong> Assigned to foundational server daemons and system services.</li>
  <li><strong>Registered Ports (1,024 – 49,151):</strong> Assigned by IANA for specific vendor applications.</li>
  <li><strong>Dynamic / Ephemeral / Private Ports (49,152 – 65,535):</strong> Allocated dynamically by client operating systems as source ports for outbound sessions.</li>
</ul>

<table>
  <thead>
    <tr>
      <th>Port Number</th>
      <th>Protocol</th>
      <th>Underlying Transport</th>
      <th>Operational Function</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>20 / 21</strong></td>
      <td>FTP</td>
      <td>TCP</td>
      <td>File Transfer Protocol (20 = Data Channel, 21 = Control Channel)</td>
    </tr>
    <tr>
      <td><strong>22</strong></td>
      <td>SSH / SFTP</td>
      <td>TCP</td>
      <td>Secure Shell; encrypted command-line management and secure transfers</td>
    </tr>
    <tr>
      <td><strong>23</strong></td>
      <td>Telnet</td>
      <td>TCP</td>
      <td>Insecure cleartext remote terminal protocol</td>
    </tr>
    <tr>
      <td><strong>25</strong></td>
      <td>SMTP</td>
      <td>TCP</td>
      <td>Simple Mail Transfer Protocol; mail relay and transfer</td>
    </tr>
    <tr>
      <td><strong>53</strong></td>
      <td>DNS</td>
      <td>UDP & TCP</td>
      <td>Domain Name System (UDP for standard queries &le; 512B; TCP for zone transfers)</td>
    </tr>
    <tr>
      <td><strong>67 / 68</strong></td>
      <td>DHCP / BOOTP</td>
      <td>UDP</td>
      <td>Dynamic Host Configuration Protocol (67 = Server listener, 68 = Client listener)</td>
    </tr>
    <tr>
      <td><strong>69</strong></td>
      <td>TFTP</td>
      <td>UDP</td>
      <td>Trivial File Transfer Protocol; unauthenticated UDP bootstrap transfer</td>
    </tr>
    <tr>
      <td><strong>80</strong></td>
      <td>HTTP</td>
      <td>TCP</td>
      <td>Hypertext Transfer Protocol (Cleartext Web)</td>
    </tr>
    <tr>
      <td><strong>110</strong></td>
      <td>POP3</td>
      <td>TCP</td>
      <td>Post Office Protocol Version 3; email retrieval</td>
    </tr>
    <tr>
      <td><strong>123</strong></td>
      <td>NTP</td>
      <td>UDP</td>
      <td>Network Time Protocol; clock synchronization</td>
    </tr>
    <tr>
      <td><strong>143</strong></td>
      <td>IMAP</td>
      <td>TCP</td>
      <td>Internet Message Access Protocol; centralized email retrieval</td>
    </tr>
    <tr>
      <td><strong>161 / 162</strong></td>
      <td>SNMP</td>
      <td>UDP</td>
      <td>Simple Network Management Protocol (161 = Polling/Get/Set, 162 = Traps/Informs)</td>
    </tr>
    <tr>
      <td><strong>179</strong></td>
      <td>BGP</td>
      <td>TCP</td>
      <td>Border Gateway Protocol; inter-domain enterprise routing</td>
    </tr>
    <tr>
      <td><strong>443</strong></td>
      <td>HTTPS</td>
      <td>TCP</td>
      <td>HTTP over TLS/SSL; encrypted Web communication</td>
    </tr>
    <tr>
      <td><strong>514</strong></td>
      <td>Syslog</td>
      <td>UDP</td>
      <td>System logging daemon notifications</td>
    </tr>
  </tbody>
</table>

<h3 class="subsection-header">2.3 Protocol Header Architectures</h3>

<div class="diagram-box">
===================================================================================
1. ETHERNET II FRAME HEADER (Layer 2 - Total Header: 14 Bytes + 4 Byte FCS)
+----------------+----------------+----------------+---------------------+---------+
| Dest MAC (6B)  | Src MAC (6B)   | EtherType (2B) | Payload (46-1500 B) | FCS(4B) |
+----------------+----------------+----------------+---------------------+---------+
EtherType Codes: 0x0800 = IPv4 | 0x86DD = IPv6 | 0x0806 = ARP | 0x8100 = 802.1Q Tag

2. IPv4 PACKET HEADER (Layer 3 - Total Header: 20 Bytes Minimum)
+--------+--------+----------------+-----------------------------------------------+
|Ver (4b)|IHL (4b)| DSCP/ECN (8b)  |             Total Length (16 bits)            |
+--------+--------+----------------+-----------------------------------------------+
|      Identification (16 bits)    |Flags(3b)|    Fragment Offset (13 bits)        |
+-----------------+----------------+-----------------------------------------------+
| Time to Live(8b)| Protocol (8b)  |          Header Checksum (16 bits)            |
+-----------------+----------------+-----------------------------------------------+
|                          Source IPv4 Address (32 bits)                           |
+----------------------------------------------------------------------------------+
|                       Destination IPv4 Address (32 bits)                         |
+----------------------------------------------------------------------------------+
Protocol Codes: 1 = ICMP | 6 = TCP | 17 = UDP | 89 = OSPF

3. TCP SEGMENT HEADER (Layer 4 - Total Header: 20 Bytes Minimum)
+----------------------------------+-----------------------------------------------+
|      Source Port (16 bits)       |          Destination Port (16 bits)           |
+----------------------------------+-----------------------------------------------+
|                         Sequence Number (32 bits)                                |
+----------------------------------------------------------------------------------+
|                      Acknowledgment Number (32 bits)                             |
+--------+--------+----------------+-----------------------------------------------+
|Offset4b|Reserved|U|A|P|R|S|F (6b)|             Window Size (16 bits)             |
+--------+--------+----------------+-----------------------------------------------+
|      Checksum (16 bits)          |            Urgent Pointer (16 bits)           |
+----------------------------------+-----------------------------------------------+
</div>

<h3 class="subsection-header">2.4 Layer 2 vs. Layer 3 Forwarding Logic</h3>
<ul>
  <li><strong>Layer 2 Forwarding (Switch CAM Table):</strong>
    <ul>
      <li><strong>Learning:</strong> Switch inspects the <em>Source MAC Address</em> of every incoming frame and records the mapping: <code>[Source MAC &rarr; Ingress Port &rarr; VLAN ID &rarr; 300s Aging Timer]</code>.</li>
      <li><strong>Flooding:</strong> If the <em>Destination MAC Address</em> is unknown (Unknown Unicast) or is the Broadcast MAC (<code>FF:FF:FF:FF:FF:FF</code>), the switch floods the frame out of all ports belonging to that VLAN except the ingress port.</li>
      <li><strong>Filtering / Forwarding:</strong> If the Destination MAC exists in the CAM table, the switch forwards the frame directly out of that single associated port.</li>
    </ul>
  </li>
  <li><strong>Layer 3 Forwarding (Router Decision Engine):</strong>
    <ul>
      <li>Router strips the Layer 2 Ethernet Frame header and checks the Layer 3 <em>Destination IP Address</em>.</li>
      <li>Performs a <strong>Longest Prefix Match</strong> lookup in the Routing Table / Forwarding Information Base (FIB).</li>
      <li>Decrements the IPv4 <strong>Time-to-Live (TTL)</strong> field by 1. If $\text{TTL} = 0$, the router drops the packet and transmits an <code>ICMP Time Exceeded (Type 11)</code> message to the source.</li>
      <li>Re-encapsulates the IP packet into a new Layer 2 Frame with the Next-Hop MAC as Destination MAC and egress interface MAC as Source MAC.</li>
    </ul>
  </li>
</ul>

<h3 class="subsection-header">2.5 IPv4 Classful vs Private Address Spaces (RFC 1918)</h3>

<table>
  <thead>
    <tr>
      <th>Class</th>
      <th>Leading Bits</th>
      <th>First Octet Range</th>
      <th>Default Mask</th>
      <th>RFC 1918 Private Ranges (Non-Routable on Internet)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Class A</strong></td>
      <td><code>0</code></td>
      <td>1 to 126</td>
      <td>255.0.0.0 (/8)</td>
      <td><code>10.0.0.0</code> to <code>10.255.255.255</code> (10.0.0.0/8 &mdash; 16,777,216 IPs)</td>
    </tr>
    <tr>
      <td><strong>Class B</strong></td>
      <td><code>10</code></td>
      <td>128 to 191</td>
      <td>255.255.0.0 (/16)</td>
      <td><code>172.16.0.0</code> to <code>172.31.255.255</code> (172.16.0.0/12 &mdash; 1,048,576 IPs)</td>
    </tr>
    <tr>
      <td><strong>Class C</strong></td>
      <td><code>110</code></td>
      <td>192 to 223</td>
      <td>255.255.255.0 (/24)</td>
      <td><code>192.168.0.0</code> to <code>192.168.255.255</code> (192.168.0.0/16 &mdash; 65,536 IPs)</td>
    </tr>
    <tr>
      <td><strong>Class D</strong></td>
      <td><code>1110</code></td>
      <td>224 to 239</td>
      <td>N/A (Multicast)</td>
      <td>Reserved for Multicast Streaming (e.g., 224.0.0.5 for OSPF)</td>
    </tr>
    <tr>
      <td><strong>Class E</strong></td>
      <td><code>1111</code></td>
      <td>240 to 255</td>
      <td>N/A (Experimental)</td>
      <td>Reserved for Research & Development; 255.255.255.255 = Limited Broadcast</td>
    </tr>
  </tbody>
</table>

<p><strong>Special IPv4 Reserved Blocks:</strong></p>
<ul>
  <li><code>127.0.0.0/8</code> (<code>127.0.0.1</code>): Host Loopback interface (internal TCP/IP stack self-testing).</li>
  <li><code>169.254.0.0/16</code>: Automatic Private IP Addressing (APIPA / Link-Local), assigned by Windows/Linux when DHCP fails.</li>
  <li><code>0.0.0.0/0</code>: Default route / unspecified source.</li>
</ul>

<h3 class="subsection-header">2.6 IPv6 Architecture & Address Mechanics</h3>
<p>IPv6 replaces 32-bit addresses with 128-bit hexadecimal addresses formatted as 8 quartets (hextets) separated by colons:</p>
<p><code>2001:0db8:85a3:0000:0000:8a2e:0370:7334</code></p>

<p><strong>Address Abbreviation Rules:</strong></p>
<ol>
  <li><strong>Omit Leading Zeros:</strong> Within any 16-bit hextet, leading zeros may be dropped (e.g., <code>:0000:</code> &rarr; <code>:0:</code>, <code>:0db8:</code> &rarr; <code>:db8:</code>).</li>
  <li><strong>Double Colon (<code>::</code>) Compression:</strong> A single contiguous sequence of all-zero hextets can be replaced with <code>::</code>. <strong>This rule can only be applied ONCE per address</strong> to prevent parsing ambiguity.</li>
</ol>
<p><em>Example:</em> <code>2001:0db8:0000:0000:0000:0000:0000:0001</code> &rarr; <strong><code>2001:db8::1</code></strong></p>

<p><strong>IPv6 Address Types & Scopes:</strong></p>
<ul>
  <li><strong>Global Unicast Address (GUA):</strong> <code>2000::/3</code> (Binary <code>001...</code>). Globally routable on public Internet.</li>
  <li><strong>Unique Local Address (ULA):</strong> <code>FC00::/7</code> (Practically <code>FD00::/8</code>). Private enterprise equivalent of RFC 1918.</li>
  <li><strong>Link-Local Address (LLA):</strong> <code>FE80::/10</code> (Range <code>fe80::</code> to <code>febf::</code>). Required on every IPv6 interface for single-link neighbor discovery and next-hop routing. Non-routable beyond the local layer 2 segment.</li>
  <li><strong>Multicast:</strong> <code>FF00::/8</code> (e.g., <code>FF02::1</code> = All Nodes, <code>FF02::2</code> = All Routers, <code>FF02::5</code> = All OSPFv3 Routers).</li>
  <li><strong>Loopback:</strong> <code>::1/128</code>.</li>
</ul>

<h2 class="section-header">3. Math & Logic Breakdown: Subnetting & EUI-64</h2>

<h3 class="subsection-header">3.1 Fast Mental Subnetting (The Magic Number Method)</h3>
<p>To subnet without an on-screen calculator, follow the 4-step Magic Number technique:</p>
<ol>
  <li><strong>Identify the Interesting Octet:</strong> The octet where the subnet mask is neither <code>255</code> nor <code>0</code>.
    <ul>
      <li>Prefix /1 to /8 &rarr; 1st Octet</li>
      <li>Prefix /9 to /16 &rarr; 2nd Octet</li>
      <li>Prefix /17 to /24 &rarr; 3rd Octet</li>
      <li>Prefix /25 to /32 &rarr; 4th Octet</li>
    </ul>
  </li>
  <li><strong>Calculate Magic Number (Block Size):</strong>
    $$\text{Magic Number} = 256 - (\text{Mask Value in Interesting Octet})$$
  </li>
  <li><strong>Find the Network ID:</strong> Count upward from 0 in increments of the Magic Number until you reach the multiple closest to, but less than or equal to, the given IP's octet.</li>
  <li><strong>Compute Usable IP Range & Broadcast:</strong>
    <ul>
      <li>$\text{First Usable IP} = \text{Network ID} + 1$</li>
      <li>$\text{Next Network ID} = \text{Network ID} + \text{Magic Number}$</li>
      <li>$\text{Broadcast Address} = \text{Next Network ID} - 1$</li>
      <li>$\text{Last Usable IP} = \text{Broadcast Address} - 1$</li>
      <li>$\text{Total Hosts} = 2^H$ where $H = 32 - \text{Prefix}$</li>
      <li>$\text{Usable Hosts} = 2^H - 2$</li>
    </ul>
  </li>
</ol>

<div class="callout callout-tip">
  <div class="callout-title">Worked Subnetting Example: 192.168.50.138/27</div>
  <p><strong>Step 1:</strong> Prefix <code>/27</code> has 27 network bits. The mask is <code>255.255.255.224</code>. Interesting octet = 4th octet (value = 224).</p>
  <p><strong>Step 2:</strong> $\text{Magic Number} = 256 - 224 = \mathbf{32}$.</p>
  <p><strong>Step 3:</strong> Multiples of 32: $0, 32, 64, 96, 128, 160...$ The number 138 falls between 128 and 160. Therefore:</p>
  <ul>
    <li><strong>Network ID:</strong> <code>192.168.50.128</code></li>
    <li><strong>First Usable Host:</strong> <code>192.168.50.129</code></li>
    <li><strong>Last Usable Host:</strong> <code>192.168.50.158</code></li>
    <li><strong>Broadcast Address:</strong> <code>192.168.50.159</code></li>
    <li><strong>Usable Host Count:</strong> $2^{(32-27)} - 2 = 2^5 - 2 = 32 - 2 = \mathbf{30}\text{ hosts}$.</li>
  </ul>
</div>

<h3 class="subsection-header">3.2 IPv6 EUI-64 (Extended Unique Identifier 64) Arithmetic</h3>
<p>To convert a 48-bit MAC address into a 64-bit Interface ID:</p>
<ol>
  <li>Split the 48-bit MAC into two equal 24-bit halves (e.g., <code>00:1A:2B</code> and <code>3C:4D:5E</code>).</li>
  <li>Insert the 16-bit hexadecimal constant <strong><code>FF:FE</code></strong> directly in the middle: <code>001A:2BFF:FE3C:4D5E</code>.</li>
  <li>Invert the 7th bit (the Universal/Local bit) in the first byte.
    <ul>
      <li>First byte: <code>0x00</code> &rarr; Binary <code>0000 0000</code>.</li>
      <li>Invert Bit 7: <code>0000 0010</code> &rarr; Hex <code>0x02</code>.</li>
    </ul>
  </li>
  <li>Final EUI-64 Interface ID: <strong><code>021a:2bff:fe3c:4d5e</code></strong>. Appended to prefix <code>2001:db8:acad:1::/64</code> &rarr; <strong><code>2001:db8:acad:1:21a:2bff:fe3c:4d5e</code></strong>.</li>
</ol>

<h2 class="section-header">4. Cisco IOS CLI Master Reference</h2>
<pre><code><span class="cli-comment">! ============================================================================</span>
<span class="cli-comment">! CORE DUAL-STACK (IPv4 &amp; IPv6) INTERFACE CONFIGURATION</span>
<span class="cli-comment">! ============================================================================</span>

<span class="cli-prompt">HQ-CORE-RTR-01#</span> <span class="cli-cmd">configure terminal</span>

<span class="cli-comment">! Mandatory: Enable global IPv6 unicast routing process on the router</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">ipv6 unicast-routing</span>

<span class="cli-comment">! Configure GigabitEthernet0/0/0 (LAN Interface)</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">interface GigabitEthernet0/0/0</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-if)#</span> <span class="cli-cmd">description Primary-Corporate-LAN-Gateway</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-if)#</span> <span class="cli-cmd">ip address 192.168.10.1 255.255.255.0</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-if)#</span> <span class="cli-cmd">ipv6 address 2001:db8:acad:10::1/64</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-if)#</span> <span class="cli-cmd">ipv6 address fe80::1 link-local</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-if)#</span> <span class="cli-cmd">no shutdown</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-if)#</span> <span class="cli-cmd">exit</span>

<span class="cli-comment">! Configure GigabitEthernet0/0/1 (WAN Interface using EUI-64)</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">interface GigabitEthernet0/0/1</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-if)#</span> <span class="cli-cmd">description Point-to-Point-WAN-Uplink</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-if)#</span> <span class="cli-cmd">ip address 10.0.0.1 255.255.255.252</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-if)#</span> <span class="cli-cmd">ipv6 address 2001:db8:acad:99::/64 eui-64</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-if)#</span> <span class="cli-cmd">no shutdown</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-if)#</span> <span class="cli-cmd">end</span></code></pre>

<h2 class="section-header">5. Verification & Diagnostics</h2>
<pre><code><span class="cli-prompt">HQ-CORE-RTR-01#</span> <span class="cli-cmd">show ip interface brief</span>
<span class="cli-output">Interface              IP-Address      OK? Method Status                Protocol</span>
<span class="cli-output">GigabitEthernet0/0/0   192.168.10.1    YES manual up                    up      </span>
<span class="cli-output">GigabitEthernet0/0/1   10.0.0.1        YES manual up                    up      </span>
<span class="cli-output">GigabitEthernet0/0/2   unassigned      YES NVRAM  administratively down down    </span>

<span class="cli-prompt">HQ-CORE-RTR-01#</span> <span class="cli-cmd">show ipv6 interface brief</span>
<span class="cli-output">GigabitEthernet0/0/0   [up/up]</span>
<span class="cli-highlight">    FE80::1</span>
<span class="cli-highlight">    2001:DB8:ACAD:10::1</span>
<span class="cli-output">GigabitEthernet0/0/1   [up/up]</span>
<span class="cli-output">    FE80::201:96FF:FE23:4501</span>
<span class="cli-output">    2001:DB8:ACAD:99:201:96FF:FE23:4501</span>

<span class="cli-prompt">HQ-CORE-RTR-01#</span> <span class="cli-cmd">show ip arp</span>
<span class="cli-output">Protocol  Address          Age (min)  Hardware Addr   Type   Interface</span>
<span class="cli-output">Internet  192.168.10.1            -   0001.9623.4501  ARPA   GigabitEthernet0/0/0</span>
<span class="cli-output">Internet  192.168.10.50          12   0050.7966.6800  ARPA   GigabitEthernet0/0/0</span></code></pre>

<h2 class="section-header">6. Hands-on Packet Tracer Lab Blueprint</h2>
<div class="diagram-box">
+------------------------------------------------------------------------------------+
|                         Lab 1-1: End-to-End Data Flow Simulation                   |
|                                                                                    |
|  [ PC-01 ]                                                            [ Server-01 ]|
|  192.168.10.50/24                                                     172.16.1.100 |
|       |                                                                    |       |
|       v                                                                    v       |
|  [ SW-01 ] -----> [ RTR-01 (Gateway) ] ===== [ RTR-02 ] -------------> [ SW-02 ]   |
|   Fa0/1             Gi0/0/0 (192.168.10.1)    Gi0/0/1 (172.16.1.1)                 |
+------------------------------------------------------------------------------------+
</div>

<p><strong>Step-by-Step Simulation Lab Tasks:</strong></p>
<ol>
  <li>Configure PC-01 with IP <code>192.168.10.50</code>, Subnet Mask <code>255.255.255.0</code>, Gateway <code>192.168.10.1</code>, DNS <code>172.16.1.100</code>.</li>
  <li>Switch Packet Tracer to <strong>Simulation Mode</strong> (bottom right stopwatch icon). Apply filter for <code>ARP</code>, <code>DNS</code>, <code>ICMP</code>, and <code>HTTP</code>.</li>
  <li>From PC-01 web browser, navigate to <code>http://enterprise.internal</code>.</li>
  <li>Observe the step-by-step PDU lifecycle:
    <ul>
      <li><em>Frame 1:</em> PC-01 triggers an ARP request for Default Gateway MAC (<code>192.168.10.1</code>) with broadcast destination <code>FF:FF:FF:FF:FF:FF</code>.</li>
      <li><em>Frame 2:</em> RTR-01 responds with Unicast ARP Reply containing its MAC address.</li>
      <li><em>Frame 3:</em> PC-01 issues DNS Query over UDP port 53 to <code>172.16.1.100</code>.</li>
      <li><em>Frame 4:</em> RTR-01 decapsulates Layer 2, examines Destination IP, updates TTL, re-encapsulates with Next-Hop MAC, and forwards across WAN.</li>
      <li><em>Frame 5:</em> TCP 3-Way Handshake (SYN &rarr; SYN-ACK &rarr; ACK) completes on Port 80.</li>
    </ul>
  </li>
</ol>

<h2 class="section-header">7. Exam Traps, Troubleshooting Scenarios & Review Questions</h2>

<div class="callout callout-trap">
  <div class="callout-title">Exam Traps & Gotchas</div>
  <ul>
    <li><strong>Forgetting 'ipv6 unicast-routing':</strong> Cisco routers do NOT forward IPv6 packets by default. You can configure IPv6 addresses on interfaces, but without the global command <code>ipv6 unicast-routing</code>, the router will act strictly as an IPv6 host and will not route traffic between subnets.</li>
    <li><strong>APIPA Confusion:</strong> An IP of <code>169.254.X.X</code> indicates that the client sent DHCP Discover broadcasts but received NO DHCP Offer responses. The client cannot reach the Internet or local gateway.</li>
    <li><strong>The Double Colon (::) Rule:</strong> An address written as <code>2001::db8::1</code> is INVALID syntax because multiple <code>::</code> create mathematical ambiguity during zero expansion.</li>
  </ul>
</div>

<div class="question-box">
  <div class="question-title">Diagnostic Question 1</div>
  <p>A network host with IP address 172.20.115.45 and subnet mask 255.255.240.0 needs to determine its broadcast address. What is the correct broadcast IP?</p>
  <div class="question-options">
    A) 172.20.115.255<br/>
    B) 172.20.119.255<br/>
    C) 172.20.127.255<br/>
    D) 172.20.255.255
  </div>
  <div class="answer-box">
    <span class="answer-badge">Correct Answer: C</span><br/>
    <strong>Technical Explanation:</strong> The interesting octet is the 3rd octet (mask value = 240). Magic Number = $256 - 240 = 16$. Multiples of 16 in the 3rd octet are $0, 16, 32, 48, 64, 80, 96, 112, 128...$ The number 115 falls between 112 and 128. The Network ID is <code>172.20.112.0</code>. The next network is <code>172.20.128.0</code>. The broadcast address is $172.20.(128-1).255 = \mathbf{172.20.127.255}$.
  </div>
</div>
`;
