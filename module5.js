// module5.js - Module 5: Security Fundamentals & Device Hardening
module.exports = `
<h1 class="module-header" id="module-5">Module 5: Security Fundamentals & Device Hardening</h1>

<div class="diagram-box">
+-----------------------------------------------------------------------------------+
|                        Enterprise Defense-in-Depth Architecture                   |
|                                                                                   |
|  [ Management Plane Hardening ]     [ Control Plane Hardening ]                   |
|  - SSHv2 Only (RSA 2048-bit)        - CoPP (Control Plane Policing)               |
|  - AAA (RADIUS / TACACS+)           - Dynamic Routing Authentication (OSPF MD5)   |
|  - VTY ACLs (access-class)          - Secure NTP & SNMPv3 Crypto                  |
|                                                                                   |
|  [ Data Plane & Layer 2 Security ]  [ Boundary & Perimeter Protection ]           |
|  - Port Security (Sticky MAC / err) - Extended ACLs (Source/Dest/Port Filtering)  |
|  - DHCP Snooping (Trust/Untrusted)  - Next-Gen Firewalls (Stateful Inspection)    |
|  - Dynamic ARP Inspection (DAI)     - Site-to-Site IPsec VPN (ESP / AES-GCM)      |
+-----------------------------------------------------------------------------------+
</div>

<h2 class="section-header">1. The Intuitive Analogy</h2>
<div class="callout callout-analogy">
  <div class="callout-title">The Fortified High-Security Diplomatic Embassy</div>
  <p>Securing an enterprise network mirrors fortifying an international embassy:</p>
  <p><strong>1. Management Hardening (Vault Access & Keycards):</strong> You do not leave the master keys in the front door. You use military-grade cipher deadbolts (SSHv2 2048-bit encryption) and require dual-custody identity checks (AAA authentication).</p>
  <p><strong>2. Access Control Lists / ACLs (Strict Checkpoint Manifests):</strong> Armed security guards inspect everyone at the gate. If a visitor is not explicitly listed on the authorized manifest, the default policy is immediate denial and escort off the premises (<strong>Implicit Deny All</strong>).</p>
  <p><strong>3. Port Security (Biometric Office Scanners):</strong> An office desk is locked to the specific employee assigned to it. If an intruder unplugs the employee's computer and plugs in a rogue hacking laptop, the port instantly triggers an alarm and deadbolts the physical outlet (<strong>Err-disabled Shutdown</strong>).</p>
  <p><strong>4. DHCP Snooping & DAI (Anti-Counterfeit Badge Checkers):</strong> Rogue agents attempting to set up a fake registration desk (Rogue DHCP server) or handing out fake identity cards (ARP Poisoning) are intercepted because security verifies every badge against the central government registry database.</p>
  <p><strong>5. IPsec VPN (Armored Highway Escort Convoy):</strong> When transport convoys travel across public hostile roads (The Internet), the cargo is sealed inside bulletproof armored containers (ESP Tunnel Mode Encapsulation) protected by cryptographic escort seals (AES-256 & SHA-256).</p>
</div>

<h2 class="section-header">2. Deep-Dive Technical Theory</h2>

<h3 class="subsection-header">2.1 Core Security Principles & Threat Vectors</h3>
<ul>
  <li><strong>The CIA Triad:</strong>
    <ul>
      <li><strong>Confidentiality:</strong> Preventing unauthorized access to data via robust encryption (AES-256, TLS 1.3).</li>
      <li><strong>Integrity:</strong> Guaranteeing data has not been altered or tampered with in transit using cryptographic hashing (SHA-256, HMAC).</li>
      <li><strong>Availability:</strong> Ensuring authorized users have uninterrupted access to resources via redundancy (HSRP, EtherChannel, RAID, DDoS mitigation).</li>
    </ul>
  </li>
  <li><strong>Threat Landscape:</strong>
    <ul>
      <li><em>Reconnaissance:</em> Port scanning (Nmap), ping sweeps, social engineering, DNS harvesting.</li>
      <li><em>Man-in-the-Middle (MitM):</em> ARP cache poisoning, rogue DHCP servers, DNS spoofing.</li>
      <li><em>Denial of Service (DoS / DDoS):</em> SYN floods, UDP amplification, broadcast storms, buffer exhaustion.</li>
      <li><em>Layer 2 Attacks:</em> MAC flooding (overflowing CAM table to turn switch into hub), VLAN hopping (double-tagging).</li>
    </ul>
  </li>
</ul>

<h3 class="subsection-header">2.2 AAA Architecture: TACACS+ vs. RADIUS</h3>

<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th>TACACS+ (Terminal Access Controller Access-Control System Plus)</th>
      <th>RADIUS (Remote Authentication Dial-In User Service)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Standard</strong></td>
      <td>Cisco Proprietary (RFC 8907)</td>
      <td>Open IETF Standard (RFC 2865 / 2866)</td>
    </tr>
    <tr>
      <td><strong>Transport Layer</strong></td>
      <td><strong>TCP Port 49</strong> (Connection-oriented, reliable)</td>
      <td><strong>UDP Ports 1812 (Auth) &amp; 1813 (Acct)</strong> (or legacy 1645/1646)</td>
    </tr>
    <tr>
      <td><strong>Encryption Scope</strong></td>
      <td><strong>Entire packet payload encrypted</strong> (Header cleartext only)</td>
      <td><strong>Only User Password encrypted</strong> (Attributes cleartext)</td>
    </tr>
    <tr>
      <td><strong>Architecture</strong></td>
      <td><strong>Strictly separates</strong> Authentication, Authorization, and Accounting</td>
      <td><strong>Combines</strong> Authentication and Authorization into single phase</td>
    </tr>
    <tr>
      <td><strong>Primary Use Case</strong></td>
      <td><strong>Device Administration</strong> (Granular per-command authorization)</td>
      <td><strong>Network Access</strong> (802.1X, VPNs, Wi-Fi Enterprise, Captive Portals)</td>
    </tr>
  </tbody>
</table>

<h3 class="subsection-header">2.3 Access Control Lists (ACLs) Mechanics & Rules</h3>
<p>ACLs are sequential lists of permit and deny conditions applied to traffic entering or exiting a router interface.</p>

<table>
  <thead>
    <tr>
      <th>ACL Type</th>
      <th>Numbered Range</th>
      <th>Expanded Range</th>
      <th>Filtering Capabilities</th>
      <th>Placement Best Practice</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Standard ACL</strong></td>
      <td>1 – 99</td>
      <td>1300 – 1999</td>
      <td>Filters strictly by <strong>Source IPv4 Address</strong> only.</td>
      <td>Place <strong>closest to the DESTINATION</strong> to avoid blocking legitimate traffic to other paths.</td>
    </tr>
    <tr>
      <td><strong>Extended ACL</strong></td>
      <td>100 – 199</td>
      <td>2000 – 2699</td>
      <td>Filters by <strong>Source IP, Destination IP, Protocol</strong> (TCP/UDP/ICMP/IP), and <strong>Port Numbers</strong> (eq, gt, lt, range).</td>
      <td>Place <strong>closest to the SOURCE</strong> to drop unwanted traffic immediately and save bandwidth.</td>
    </tr>
  </tbody>
</table>

<p><strong>Core ACL Processing Rules:</strong></p>
<ol>
  <li><strong>Top-to-Bottom Sequential Execution:</strong> Packets are tested against statements in strict line order (by sequence number).</li>
  <li><strong>Immediate First-Match Exit:</strong> Once a match occurs (permit or deny), processing stops instantly. No further lines are checked.</li>
  <li><strong>The Implicit Deny All:</strong> Every ACL has an invisible final rule: <code>deny ip any any</code> (or <code>deny any</code>). Any packet that fails to match an explicit statement is silently dropped.</li>
  <li><strong>Directionality:</strong> Can be applied <strong>inbound</strong> (before routing lookup) or <strong>outbound</strong> (after routing lookup and queuing). Only ONE ACL per interface, per direction, per layer 3 protocol.</li>
</ol>

<h3 class="subsection-header">2.4 Layer 2 Switchport Security Mitigations</h3>

<h4 class="subsubsection-header">1. Switchport Port Security</h4>
<p>Restricts input to an interface by limiting and identifying MAC addresses of the stations allowed to access the port.</p>
<ul>
  <li><strong>Static MAC:</strong> Manually configured: <code>switchport port-security mac-address &lt;MAC&gt;</code>.</li>
  <li><strong>Dynamic MAC:</strong> Learned dynamically from frame source MACs; removed upon reboot.</li>
  <li><strong>Sticky MAC:</strong> Dynamically learned upon connection and immediately written permanently into the active <code>running-config</code>: <code>switchport port-security mac-address sticky</code>.</li>
</ul>

<table>
  <thead>
    <tr>
      <th>Violation Mode</th>
      <th>Drops Illegal Traffic?</th>
      <th>Generates Syslog &amp; SNMP Trap?</th>
      <th>Increments Violation Counter?</th>
      <th>Shuts Down Port to Err-Disabled?</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Protect</strong></td>
      <td><strong>Yes</strong></td>
      <td>No</td>
      <td>No</td>
      <td>No (Port remains UP)</td>
    </tr>
    <tr>
      <td><strong>Restrict</strong></td>
      <td><strong>Yes</strong></td>
      <td><strong>Yes</strong></td>
      <td><strong>Yes</strong></td>
      <td>No (Port remains UP)</td>
    </tr>
    <tr>
      <td><strong>Shutdown (Default)</strong></td>
      <td><strong>Yes</strong></td>
      <td><strong>Yes</strong></td>
      <td><strong>Yes</strong></td>
      <td><strong>Yes</strong> (Port transitions to <code>err-disabled</code>)</td>
    </tr>
  </tbody>
</table>

<h4 class="subsubsection-header">2. DHCP Snooping</h4>
<p>Protects against Rogue DHCP servers (handing out malicious default gateways/DNS) and DHCP Starvation attacks (exhausting pool with spoofed MACs).</p>
<ul>
  <li><strong>Trusted Ports:</strong> Connected to legitimate DHCP servers or upstream switches. Configured with: <code>ip dhcp snooping trust</code>. DHCP Offer and ACK packets are allowed.</li>
  <li><strong>Untrusted Ports:</strong> Facing end-user access devices. If a DHCP Offer or ACK packet arrives on an untrusted port, it is immediately dropped and the port is placed in <code>err-disabled</code>.</li>
  <li><strong>DHCP Snooping Binding Table:</strong> Dynamically tracks <code>[MAC Address | Assigned IP | Lease Time | VLAN | Port]</code>.</li>
</ul>

<h4 class="subsubsection-header">3. Dynamic ARP Inspection (DAI)</h4>
<p>Mitigates ARP Poisoning / Man-in-the-Middle attacks. In traditional Ethernet, any host can reply to an ARP request claiming ownership of any IP address.</p>
<ul>
  <li>DAI intercepts all ARP requests and replies on untrusted switchports.</li>
  <li>Cross-references the sender IP and MAC in the ARP payload against the <strong>DHCP Snooping Binding Table</strong>.</li>
  <li>If the IP-to-MAC binding does not match, the ARP frame is dropped and logged.</li>
</ul>

<h3 class="subsection-header">2.5 IPsec Site-to-Site VPN Architecture</h3>

<div class="diagram-box">
+-----------------------------------------------------------------------------------+
|                        IPsec Site-to-Site VPN Framework                           |
|                                                                                   |
|  [ IKE Phase 1: Management Tunnel (ISAKMP SA) ]                                  |
|  Negotiates secure control channel. Parameters (HAGLE):                           |
|  - H: Hash (SHA-256 / SHA-512)                                                   |
|  - A: Authentication (Pre-Shared Key / RSA Certificates)                          |
|  - G: Diffie-Hellman Key Exchange Group (Group 14 = 2048-bit, Group 19/20 = ECC)   |
|  - L: Lifetime (Default: 86400 seconds / 24 hours)                                |
|  - E: Encryption (AES-256-CBC / AES-GCM)                                          |
|                                                                                   |
|  [ IKE Phase 2: Data Tunnel (IPsec SA) ]                                          |
|  Negotiates unidirectional security associations for data transport:             |
|  - Protocol: Encapsulating Security Payload (ESP - IP Protocol 50)                |
|  - Transform Set: esp-aes 256 esp-sha256-hmac                                     |
|  - Encapsulation Mode: Tunnel Mode (New outer IP header added)                   |
|  - Proxy ACL / Crypto Map: Identifies interesting traffic (e.g. 192.168.10.0/24) |
+-----------------------------------------------------------------------------------+
</div>

<h2 class="section-header">3. Math & Logic Breakdown: Wildcard Masks</h2>
<p>A Wildcard Mask tells Cisco IOS which bits of an IP address must match (<code>0</code> = exact match required) and which bits are ignored (<code>1</code> = wildcard / don't care).</p>
$$\text{Wildcard Mask} = 255.255.255.255 - \text{Subnet Mask}$$

<div class="callout callout-tip">
  <div class="callout-title">Worked Wildcard Mask Calculation</div>
  <p><strong>Example 1:</strong> Calculate Wildcard Mask for Subnet Mask <code>255.255.255.224</code> (/27):</p>
  <pre><code>  255 . 255 . 255 . 255
- 255 . 255 . 255 . 224
------------------------
    0 .   0 .   0 .  31   ===> Wildcard Mask = 0.0.0.31</code></pre>
  <p><strong>Example 2:</strong> Single Host (/32): Mask <code>255.255.255.255</code> &rarr; Wildcard = <strong><code>0.0.0.0</code></strong> (or keyword <code>host</code>).</p>
  <p><strong>Example 3:</strong> All IP Addresses (/0): Mask <code>0.0.0.0</code> &rarr; Wildcard = <strong><code>255.255.255.255</code></strong> (or keyword <code>any</code>).</p>
</div>

<h2 class="section-header">4. Cisco IOS CLI Master Reference</h2>
<pre><code><span class="cli-comment">! ============================================================================</span>
<span class="cli-comment">! COMPREHENSIVE SECURITY HARDENING: PORT SEC, SNOOPING, DAI &amp; EXTENDED ACLs</span>
<span class="cli-comment">! ============================================================================</span>

<span class="cli-prompt">SW-ACC-01#</span> <span class="cli-cmd">configure terminal</span>

<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-comment">! 1. LAYER 2 PORT SECURITY CONFIGURATION (EDGE ACCESS PORT)</span>
<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-prompt">SW-ACC-01(config)#</span> <span class="cli-cmd">interface FastEthernet0/5</span>
<span class="cli-prompt">SW-ACC-01(config-if)#</span> <span class="cli-cmd">switchport mode access</span>
<span class="cli-prompt">SW-ACC-01(config-if)#</span> <span class="cli-cmd">switchport access vlan 10</span>
<span class="cli-prompt">SW-ACC-01(config-if)#</span> <span class="cli-cmd">switchport port-security</span>                     <span class="cli-comment">! Enable Port Security</span>
<span class="cli-prompt">SW-ACC-01(config-if)#</span> <span class="cli-cmd">switchport port-security maximum 2</span>            <span class="cli-comment">! Allow Max 2 MACs (PC + Phone)</span>
<span class="cli-prompt">SW-ACC-01(config-if)#</span> <span class="cli-cmd">switchport port-security mac-address sticky</span>   <span class="cli-comment">! Learn &amp; save MAC dynamically</span>
<span class="cli-prompt">SW-ACC-01(config-if)#</span> <span class="cli-cmd">switchport port-security violation restrict</span>   <span class="cli-comment">! Drop &amp; log without shutdown</span>
<span class="cli-prompt">SW-ACC-01(config-if)#</span> <span class="cli-cmd">exit</span>

<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-comment">! 2. DHCP SNOOPING &amp; DYNAMIC ARP INSPECTION (DAI)</span>
<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-prompt">SW-ACC-01(config)#</span> <span class="cli-cmd">ip dhcp snooping</span>
<span class="cli-prompt">SW-ACC-01(config)#</span> <span class="cli-cmd">ip dhcp snooping vlan 10,20</span>
<span class="cli-prompt">SW-ACC-01(config)#</span> <span class="cli-cmd">no ip dhcp snooping information option</span>           <span class="cli-comment">! Required for non-relay DHCP</span>
<span class="cli-prompt">SW-ACC-01(config)#</span> <span class="cli-cmd">ip arp inspection vlan 10,20</span>                     <span class="cli-comment">! Enable DAI on VLANs</span>

<span class="cli-comment">! Trust Uplink Trunk Port connected to Core Switch / Router</span>
<span class="cli-prompt">SW-ACC-01(config)#</span> <span class="cli-cmd">interface GigabitEthernet0/1</span>
<span class="cli-prompt">SW-ACC-01(config-if)#</span> <span class="cli-cmd">ip dhcp snooping trust</span>
<span class="cli-prompt">SW-ACC-01(config-if)#</span> <span class="cli-cmd">ip arp inspection trust</span>
<span class="cli-prompt">SW-ACC-01(config-if)#</span> <span class="cli-cmd">exit</span>

<span class="cli-comment">! Rate limit untrusted client ports to mitigate DoS storms</span>
<span class="cli-prompt">SW-ACC-01(config)#</span> <span class="cli-cmd">interface range FastEthernet0/1 - 24</span>
<span class="cli-prompt">SW-ACC-01(config-if-range)#</span> <span class="cli-cmd">ip dhcp snooping limit rate 15</span>        <span class="cli-comment">! Max 15 DHCP packets/sec</span>
<span class="cli-prompt">SW-ACC-01(config-if-range)#</span> <span class="cli-cmd">ip arp inspection limit rate 15</span>         <span class="cli-comment">! Max 15 ARP packets/sec</span>
<span class="cli-prompt">SW-ACC-01(config-if-range)#</span> <span class="cli-cmd">exit</span>

<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-comment">! 3. ENTERPRISE NAMED EXTENDED ACL (ROUTER / L3 SWITCH)</span>
<span class="cli-comment">! ----------------------------------------------------------------------------</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">ip access-list extended SECURE_ENTERPRISE_ACL</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class="cli-cmd">remark --- Rule 10: Permit Established TCP Replies ---</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class="cli-cmd">permit tcp any 192.168.10.0 0.0.0.255 established</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class="cli-cmd">remark --- Rule 20: Permit Admin SSH Access ---</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class="cli-cmd">permit tcp 192.168.10.0 0.0.0.255 host 172.16.1.1 eq 22</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class="cli-cmd">remark --- Rule 30: Permit Secure Web to DMZ ---</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class="cli-cmd">permit tcp 192.168.10.0 0.0.0.255 host 172.16.1.100 eq 443</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class="cli-cmd">remark --- Rule 40: Permit Internal DNS Queries ---</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class="cli-cmd">permit udp 192.168.10.0 0.0.0.255 host 172.16.1.50 eq 53</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class="cli-cmd">remark --- Rule 50: Explicit Deny &amp; Log All Other Traffic ---</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class="cli-cmd">deny ip any any log</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class="cli-cmd">exit</span>

<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">interface GigabitEthernet0/0/0.10</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-subif)#</span> <span class="cli-cmd">ip access-group SECURE_ENTERPRISE_ACL in</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-subif)#</span> <span class="cli-cmd">end</span></code></pre>

<h2 class="section-header">5. Verification & Diagnostics</h2>
<pre><code><span class="cli-prompt">SW-ACC-01#</span> <span class="cli-cmd">show port-security interface FastEthernet0/5</span>
<span class="cli-output">Port Security              : Enabled</span>
<span class="cli-output">Port Status                : Secure-up</span>
<span class="cli-output">Violation Mode             : Restrict</span>
<span class="cli-output">Aging Time                 : 0 mins</span>
<span class="cli-output">Maximum MAC Addresses      : 2</span>
<span class="cli-output">Total MAC Addresses        : 1</span>
<span class="cli-output">Configured MAC Addresses   : 0</span>
<span class="cli-highlight">Sticky MAC Addresses       : 1</span>
<span class="cli-output">Last Source Address:Vlan   : 0050.7966.6800:10</span>
<span class="cli-output">Security Violation Count   : 0</span>

<span class="cli-prompt">SW-ACC-01#</span> <span class="cli-cmd">show ip dhcp snooping binding</span>
<span class="cli-output">MacAddress          IpAddress        Lease(sec)  Type           VLAN  Interface</span>
<span class="cli-highlight">------------------  ---------------  ----------  -------------  ----  --------------------</span>
<span class="cli-highlight">00:50:79:66:68:00   192.168.10.50    604800      dhcp-snooping  10    FastEthernet0/5</span>

<span class="cli-prompt">HQ-CORE-RTR-01#</span> <span class="cli-cmd">show access-lists SECURE_ENTERPRISE_ACL</span>
<span class="cli-output">Extended IP access list SECURE_ENTERPRISE_ACL</span>
<span class="cli-output">    10 permit tcp any 192.168.10.0 0.0.0.255 established (1420 matches)</span>
<span class="cli-output">    20 permit tcp 192.168.10.0 0.0.0.255 host 172.16.1.1 eq 22 (18 matches)</span>
<span class="cli-output">    30 permit tcp 192.168.10.0 0.0.0.255 host 172.16.1.100 eq 443 (894 matches)</span>
<span class="cli-output">    40 permit udp 192.168.10.0 0.0.0.255 host 172.16.1.50 eq domain (310 matches)</span>
<span class="cli-output">    50 deny ip any any log (4 matches)</span></code></pre>

<h2 class="section-header">6. Hands-on Packet Tracer Lab Blueprint</h2>
<div class="diagram-box">
+------------------------------------------------------------------------------------+
|                         Lab 5-1: Comprehensive Edge Security Lab                   |
|                                                                                    |
|  [ Authorized PC-01 ]       [ Rogue Attacker Laptop ]                              |
|  (Sticky MAC Learned)       (Spoofed MAC / Rogue DHCP)                             |
|           |                             |                                          |
|           v                             v                                          |
|     [ Port Fa0/1 ]                [ Port Fa0/2 ]                                   |
|  +-------------------------------------------------------------------+             |
|  |                     Access Switch (SW-ACC-01)                     |             |
|  |      - Port Security (Violation Restrict/Shutdown)                |             |
|  |      - DHCP Snooping Enabled (Trust Gi0/1)                        |             |
|  |      - Dynamic ARP Inspection (DAI Enabled)                       |             |
|  +-------------------------------------------------------------------+             |
|                                 | Uplink (Gi0/1 - Trusted)                         |
|                                 v                                                  |
|                      [ Gateway Router &amp; DHCP Server ]                              |
+------------------------------------------------------------------------------------+
</div>

<p><strong>Step-by-Step Lab Tasks:</strong></p>
<ol>
  <li>Configure Port Security on <code>Fa0/1</code> with <code>maximum 1</code>, <code>mac-address sticky</code>, and <code>violation shutdown</code>. Connect PC-01 and verify traffic passes.</li>
  <li>Unplug PC-01 and plug in Rogue Attacker Laptop into <code>Fa0/1</code>. Send a packet. Observe that the port immediately transitions to <code>err-disabled</code> (amber link light).</li>
  <li>Recover the port: Disconnect rogue laptop, plug PC-01 back in, and run <code>shutdown</code> followed by <code>no shutdown</code> on <code>Fa0/1</code>.</li>
  <li>Enable DHCP Snooping globally and on VLAN 10. Set <code>GigabitEthernet0/1</code> to <code>ip dhcp snooping trust</code>.</li>
  <li>Attach a Rogue DHCP server to <code>Fa0/2</code>. Attempt to lease addresses. Verify that DHCP Snooping intercepts and drops rogue offers on untrusted port <code>Fa0/2</code>.</li>
</ol>

<h2 class="section-header">7. Exam Traps, Troubleshooting Scenarios & Review Questions</h2>

<div class="callout callout-trap">
  <div class="callout-title">Security & ACL Traps</div>
  <ul>
    <li><strong>Port Security on Dynamic Ports:</strong> Port security cannot be enabled on an interface in <code>dynamic desirable</code> or <code>dynamic auto</code> mode. You MUST explicitly enter <code>switchport mode access</code> before typing <code>switchport port-security</code>.</li>
    <li><strong>The Missing Permit in ACLs:</strong> Because of the implicit <code>deny ip any any</code> at the end of every ACL, configuring an ACL with only deny statements (e.g., <code>deny tcp host A host B eq 80</code>) will accidentally BLOCK ALL TRAFFIC. You must add <code>permit ip any any</code> at the end.</li>
    <li><strong>DHCP Snooping / DAI Dependency:</strong> Dynamic ARP Inspection (DAI) relies 100% on the DHCP Snooping Binding Table. If DHCP Snooping is not enabled first, DAI will drop ALL ARP packets on untrusted ports, taking down the entire LAN.</li>
  </ul>
</div>

<div class="question-box">
  <div class="question-title">Diagnostic Question 1</div>
  <p>An administrator configures an access switchport with <code>switchport port-security violation restrict</code>. When an unauthorized MAC address sends frames through the port, what occurs?</p>
  <div class="question-options">
    A) The port is immediately shut down and placed into err-disabled state.<br/>
    B) Frames from the unauthorized MAC are dropped, a Syslog message is generated, the violation counter increments, and the port remains active.<br/>
    C) Frames from the unauthorized MAC are dropped silently with no logging, and the port remains active.<br/>
    D) The frame is forwarded to the default gateway for deep packet inspection.
  </div>
  <div class="answer-box">
    <span class="answer-badge">Correct Answer: B</span><br/>
    <strong>Technical Explanation:</strong> The <code>restrict</code> violation mode drops invalid frames, increments the security violation counter, and generates Syslog and SNMP alerts, but does NOT shut down the port. (<code>protect</code> drops silently without alerts; <code>shutdown</code> shuts the port down into <code>err-disabled</code>).
  </div>
</div>
`;
