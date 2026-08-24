// appendixB.js - Appendix B: The Ultimate Cisco IOS Command Dictionary
module.exports = `
<h1 class="module-header" id="appendix-b">Appendix B: The Ultimate Cisco IOS Command Dictionary</h1>

<p>An alphabetical, exhaustive reference compilation of every Cisco IOS command covered across this curriculum, complete with operational configuration modes and functional engineering descriptions.</p>

<table>
  <thead>
    <tr>
      <th>Command Syntax</th>
      <th>Configuration Mode</th>
      <th>Operational Engineering Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>access-class &lt;ACL&gt; in|out</code></td>
      <td>Line Configuration</td>
      <td>Restricts incoming or outgoing Telnet/SSH management sessions on VTY lines using an ACL.</td>
    </tr>
    <tr>
      <td><code>auto-cost reference-bandwidth &lt;MBPS&gt;</code></td>
      <td>Router Configuration (OSPF)</td>
      <td>Adjusts the reference bandwidth (in Mbps) used in OSPF cost calculations (e.g., 10000 for 10G).</td>
    </tr>
    <tr>
      <td><code>banner motd &lt;delim&gt; &lt;text&gt; &lt;delim&gt;</code></td>
      <td>Global Configuration</td>
      <td>Configures the Message of the Day legal warning banner displayed upon connection to the device.</td>
    </tr>
    <tr>
      <td><code>channel-group &lt;NUM&gt; mode active|passive|desirable|auto|on</code></td>
      <td>Interface / Range Configuration</td>
      <td>Assigns physical interfaces to an EtherChannel bundle and defines negotiation protocol (LACP, PAgP, or Static).</td>
    </tr>
    <tr>
      <td><code>class-map match-any|match-all &lt;NAME&gt;</code></td>
      <td>Global Configuration</td>
      <td>Defines a QoS traffic classification container to match packet criteria (e.g., DSCP, CoS, ACL).</td>
    </tr>
    <tr>
      <td><code>clear mac address-table dynamic</code></td>
      <td>Privileged EXEC</td>
      <td>Flushes dynamically learned MAC addresses from the switch CAM table.</td>
    </tr>
    <tr>
      <td><code>config-register &lt;HEX_VALUE&gt;</code></td>
      <td>Global Configuration</td>
      <td>Sets the 16-bit software configuration register in NVRAM (e.g., 0x2102 normal, 0x2142 password recovery).</td>
    </tr>
    <tr>
      <td><code>configure terminal</code></td>
      <td>Privileged EXEC</td>
      <td>Enters Global Configuration Mode from Privileged EXEC mode.</td>
    </tr>
    <tr>
      <td><code>copy running-config startup-config</code></td>
      <td>Privileged EXEC</td>
      <td>Saves active RAM configuration permanently into NVRAM.</td>
    </tr>
    <tr>
      <td><code>crypto key generate rsa modulus &lt;BITS&gt;</code></td>
      <td>Global Configuration</td>
      <td>Generates RSA cryptographic key pairs required for SSHv2 server operation (minimum 2048 recommended).</td>
    </tr>
    <tr>
      <td><code>default-information originate [always]</code></td>
      <td>Router Configuration (OSPF)</td>
      <td>Generates and advertises a default route (0.0.0.0/0) into the OSPF domain.</td>
    </tr>
    <tr>
      <td><code>description &lt;TEXT&gt;</code></td>
      <td>Interface / Line Configuration</td>
      <td>Assigns a human-readable documentation label to an interface or line.</td>
    </tr>
    <tr>
      <td><code>enable</code></td>
      <td>User EXEC</td>
      <td>Elevates session privilege level from User EXEC mode (<code>&gt;</code>) to Privileged EXEC mode (<code>#</code>).</td>
    </tr>
    <tr>
      <td><code>enable algorithm-type scrypt secret &lt;PASS&gt;</code></td>
      <td>Global Configuration</td>
      <td>Sets the master Privileged EXEC access secret using secure Type 9 (scrypt) one-way cryptographic hash.</td>
    </tr>
    <tr>
      <td><code>encapsulation dot1Q &lt;VLAN_ID&gt;</code></td>
      <td>Subinterface Configuration</td>
      <td>Enables IEEE 802.1Q trunk tagging and associates the subinterface with a specific VLAN for Inter-VLAN routing (ROAS).</td>
    </tr>
    <tr>
      <td><code>errdisable recovery cause &lt;CAUSE&gt;</code></td>
      <td>Global Configuration</td>
      <td>Enables automatic software recovery for interfaces placed into <code>err-disabled</code> state (e.g., bpduguard, psecure-violation).</td>
    </tr>
    <tr>
      <td><code>exec-timeout &lt;MINUTES&gt; &lt;SECONDS&gt;</code></td>
      <td>Line Configuration</td>
      <td>Sets the inactivity timer after which an idle CLI management session is automatically disconnected.</td>
    </tr>
    <tr>
      <td><code>hostname &lt;NAME&gt;</code></td>
      <td>Global Configuration</td>
      <td>Assigns the device system identifier hostname displayed in the CLI prompt.</td>
    </tr>
    <tr>
      <td><code>interface &lt;TYPE&gt;&lt;SLOT/PORT&gt;</code></td>
      <td>Global Configuration</td>
      <td>Enters interface configuration sub-mode for a physical or logical port.</td>
    </tr>
    <tr>
      <td><code>interface range &lt;TYPE&gt;&lt;START&gt; - &lt;END&gt;</code></td>
      <td>Global Configuration</td>
      <td>Applies subsequent configuration commands simultaneously to multiple interfaces.</td>
    </tr>
    <tr>
      <td><code>ip access-list standard|extended &lt;NAME&gt;</code></td>
      <td>Global Configuration</td>
      <td>Enters named standard or extended Access Control List configuration mode.</td>
    </tr>
    <tr>
      <td><code>ip address &lt;IP&gt; &lt;SUBNET_MASK&gt;</code></td>
      <td>Interface Configuration</td>
      <td>Assigns an IPv4 address and subnet mask to a network interface or SVI.</td>
    </tr>
    <tr>
      <td><code>ip arp inspection vlan &lt;VLAN_LIST&gt;</code></td>
      <td>Global Configuration</td>
      <td>Enables Dynamic ARP Inspection (DAI) on specified VLANs to prevent ARP cache poisoning.</td>
    </tr>
    <tr>
      <td><code>ip dhcp excluded-address &lt;LOW_IP&gt; [HIGH_IP]</code></td>
      <td>Global Configuration</td>
      <td>Reserves static IP addresses preventing the local DHCP server from leasing them to clients.</td>
    </tr>
    <tr>
      <td><code>ip dhcp pool &lt;POOL_NAME&gt;</code></td>
      <td>Global Configuration</td>
      <td>Creates a DHCP address allocation pool and enters DHCP pool configuration mode.</td>
    </tr>
    <tr>
      <td><code>ip dhcp snooping</code></td>
      <td>Global Configuration</td>
      <td>Enables DHCP Snooping globally to intercept rogue DHCP offers and build the binding database.</td>
    </tr>
    <tr>
      <td><code>ip dhcp snooping trust</code></td>
      <td>Interface Configuration</td>
      <td>Designates a switchport as trusted, allowing DHCP server Offer and ACK messages to pass.</td>
    </tr>
    <tr>
      <td><code>ip helper-address &lt;SERVER_IP&gt;</code></td>
      <td>Interface Configuration</td>
      <td>Configures a DHCP Relay Agent to forward client broadcast requests as directed unicast to a central server.</td>
    </tr>
    <tr>
      <td><code>ip nat inside | ip nat outside</code></td>
      <td>Interface Configuration</td>
      <td>Designates whether an interface faces the private internal network or public external network for NAT translation.</td>
    </tr>
    <tr>
      <td><code>ip nat inside source list &lt;ACL&gt; interface &lt;IF&gt; overload</code></td>
      <td>Global Configuration</td>
      <td>Enables Port Address Translation (PAT / NAT Overload) using the public IP of the specified egress interface.</td>
    </tr>
    <tr>
      <td><code>ip route &lt;PREFIX&gt; &lt;MASK&gt; &lt;NEXT_HOP|IF&gt; [AD]</code></td>
      <td>Global Configuration</td>
      <td>Installs a static route into the routing table, optionally defining a custom Administrative Distance for floating backups.</td>
    </tr>
    <tr>
      <td><code>ip ssh version 2</code></td>
      <td>Global Configuration</td>
      <td>Enforces SSH Version 2 exclusively and disables vulnerable legacy SSHv1.</td>
    </tr>
    <tr>
      <td><code>ipv6 address &lt;IPV6_ADDR&gt;/&lt;PREFIX&gt; [eui-64]</code></td>
      <td>Interface Configuration</td>
      <td>Assigns a static IPv6 address, optionally generating the 64-bit host ID automatically via EUI-64.</td>
    </tr>
    <tr>
      <td><code>ipv6 address &lt;IPV6_ADDR&gt; link-local</code></td>
      <td>Interface Configuration</td>
      <td>Manually specifies a custom Link-Local IPv6 address (FE80::/10) on an interface.</td>
    </tr>
    <tr>
      <td><code>ipv6 unicast-routing</code></td>
      <td>Global Configuration</td>
      <td>Mandatory command to activate global IPv6 packet forwarding and routing engine on a Cisco router.</td>
    </tr>
    <tr>
      <td><code>logging host &lt;IP&gt;</code></td>
      <td>Global Configuration</td>
      <td>Configures the destination IP address of a remote centralized Syslog server daemon.</td>
    </tr>
    <tr>
      <td><code>logging synchronous</code></td>
      <td>Line Configuration</td>
      <td>Prevents unsolicited console log and debug messages from interrupting active CLI input.</td>
    </tr>
    <tr>
      <td><code>login local</code></td>
      <td>Line Configuration</td>
      <td>Enforces authentication against the local username/secret database on console or VTY lines.</td>
    </tr>
    <tr>
      <td><code>netconf-yang</code></td>
      <td>Global Configuration</td>
      <td>Activates the NETCONF data model subsystem on TCP/SSH port 830.</td>
    </tr>
    <tr>
      <td><code>no ip domain-lookup</code></td>
      <td>Global Configuration</td>
      <td>Disables automatic DNS broadcast queries on mistyped CLI commands, preventing terminal hangs.</td>
    </tr>
    <tr>
      <td><code>no shutdown</code></td>
      <td>Interface Configuration</td>
      <td>Administratively enables a network interface, transitioning its state to UP.</td>
    </tr>
    <tr>
      <td><code>ntp server &lt;IP&gt; [prefer]</code></td>
      <td>Global Configuration</td>
      <td>Configures an external NTP time server for clock synchronization.</td>
    </tr>
    <tr>
      <td><code>passive-interface &lt;IF&gt; | default</code></td>
      <td>Router Configuration (OSPF)</td>
      <td>Suppresses sending OSPF Hello packets out of an interface while still advertising its connected subnet.</td>
    </tr>
    <tr>
      <td><code>policy-map &lt;NAME&gt;</code></td>
      <td>Global Configuration</td>
      <td>Creates a QoS policy map to associate actions (e.g., priority, bandwidth, police) with class maps.</td>
    </tr>
    <tr>
      <td><code>reload</code></td>
      <td>Privileged EXEC</td>
      <td>Reboots the operating system and re-initializes hardware.</td>
    </tr>
    <tr>
      <td><code>restconf</code></td>
      <td>Global Configuration</td>
      <td>Activates the RESTCONF programmatic HTTPS subsystem on port 443.</td>
    </tr>
    <tr>
      <td><code>router ospf &lt;PROCESS_ID&gt;</code></td>
      <td>Global Configuration</td>
      <td>Initializes the OSPFv2 routing process and enters router configuration mode.</td>
    </tr>
    <tr>
      <td><code>router-id &lt;IPv4_FORMAT&gt;</code></td>
      <td>Router Configuration (OSPF)</td>
      <td>Statically assigns the 32-bit OSPF Router ID.</td>
    </tr>
    <tr>
      <td><code>service password-encryption</code></td>
      <td>Global Configuration</td>
      <td>Applies Cisco Type 7 reversible encryption to all cleartext passwords stored in the configuration file.</td>
    </tr>
    <tr>
      <td><code>service-policy input|output &lt;POLICY_MAP&gt;</code></td>
      <td>Interface Configuration</td>
      <td>Attaches a QoS policy map to an interface in the ingress or egress direction.</td>
    </tr>
    <tr>
      <td><code>show access-lists [NAME]</code></td>
      <td>Privileged EXEC</td>
      <td>Displays configured standard and extended ACLs along with match counter statistics.</td>
    </tr>
    <tr>
      <td><code>show cdp neighbors [detail]</code></td>
      <td>Privileged EXEC</td>
      <td>Displays directly connected Cisco devices discovered via Cisco Discovery Protocol.</td>
    </tr>
    <tr>
      <td><code>show etherchannel summary</code></td>
      <td>Privileged EXEC</td>
      <td>Displays one-line status summaries of all Port-Channels, active protocols, and bundled member ports.</td>
    </tr>
    <tr>
      <td><code>show interfaces trunk</code></td>
      <td>Privileged EXEC</td>
      <td>Displays active 802.1Q trunk ports, native VLANs, trunk encapsulation, and allowed VLAN lists.</td>
    </tr>
    <tr>
      <td><code>show ip dhcp binding</code></td>
      <td>Privileged EXEC</td>
      <td>Displays active IPv4 address leases assigned by the local IOS DHCP server.</td>
    </tr>
    <tr>
      <td><code>show ip interface brief</code></td>
      <td>Privileged EXEC</td>
      <td>Displays high-level summary of all IPv4 interfaces, IP addresses, Layer 1 Status, and Layer 2 Protocol.</td>
    </tr>
    <tr>
      <td><code>show ip nat translations</code></td>
      <td>Privileged EXEC</td>
      <td>Displays active Inside Local, Inside Global, Outside Local, and Outside Global NAT/PAT translation sessions.</td>
    </tr>
    <tr>
      <td><code>show ip ospf neighbor</code></td>
      <td>Privileged EXEC</td>
      <td>Displays active OSPF neighbor adjacencies, interface states (FULL/DR/BDR/DROther), and dead timers.</td>
    </tr>
    <tr>
      <td><code>show ip route</code></td>
      <td>Privileged EXEC</td>
      <td>Displays the active IPv4 Routing Information Base (RIB), source codes, metrics, and next-hops.</td>
    </tr>
    <tr>
      <td><code>show mac address-table</code></td>
      <td>Privileged EXEC</td>
      <td>Displays the Layer 2 switch CAM table mapping MAC addresses to ports and VLANs.</td>
    </tr>
    <tr>
      <td><code>show port-security interface &lt;IF&gt;</code></td>
      <td>Privileged EXEC</td>
      <td>Displays port security state, violation mode, maximum allowed MACs, and violation count.</td>
    </tr>
    <tr>
      <td><code>show spanning-tree [vlan &lt;ID&gt;]</code></td>
      <td>Privileged EXEC</td>
      <td>Displays Spanning Tree state, Root Bridge BID, local BID, port roles (Root/Desg/Altn), and port states.</td>
    </tr>
    <tr>
      <td><code>show standby [brief]</code></td>
      <td>Privileged EXEC</td>
      <td>Displays HSRP redundancy groups, Virtual IP addresses, active/standby router states, and priority values.</td>
    </tr>
    <tr>
      <td><code>show version</code></td>
      <td>Privileged EXEC</td>
      <td>Displays system hardware, IOS software release version, device uptime, and configuration register.</td>
    </tr>
    <tr>
      <td><code>snmp-server group &lt;GRP&gt; v3 priv</code></td>
      <td>Global Configuration</td>
      <td>Configures an SNMPv3 security group enforcing AuthPriv encryption.</td>
    </tr>
    <tr>
      <td><code>snmp-server user &lt;USER&gt; &lt;GRP&gt; v3 auth ... priv ...</code></td>
      <td>Global Configuration</td>
      <td>Defines an SNMPv3 user with HMAC-SHA authentication and AES encryption passwords.</td>
    </tr>
    <tr>
      <td><code>spanning-tree mode rapid-pvst</code></td>
      <td>Global Configuration</td>
      <td>Sets the spanning tree operational mode to Rapid Per-VLAN Spanning Tree Plus (802.1w).</td>
    </tr>
    <tr>
      <td><code>spanning-tree portfast [default]</code></td>
      <td>Interface / Global Config</td>
      <td>Enables PortFast to transition access ports immediately to Forwarding state, bypassing listening/learning.</td>
    </tr>
    <tr>
      <td><code>spanning-tree portfast bpduguard [default|enable]</code></td>
      <td>Global / Interface Config</td>
      <td>Enables BPDU Guard to shut down PortFast ports if an unauthorized BPDU frame is received.</td>
    </tr>
    <tr>
      <td><code>spanning-tree vlan &lt;ID&gt; root primary|secondary</code></td>
      <td>Global Configuration</td>
      <td>Automatically sets local switch priority to 24576 (primary) or 28672 (secondary) for the specified VLAN.</td>
    </tr>
    <tr>
      <td><code>standby &lt;GRP&gt; ip &lt;VIRTUAL_IP&gt;</code></td>
      <td>Interface / Subinterface Config</td>
      <td>Defines the virtual default gateway IP address for an HSRP redundancy group.</td>
    </tr>
    <tr>
      <td><code>standby &lt;GRP&gt; preempt [delay minimum &lt;SEC&gt;]</code></td>
      <td>Interface / Subinterface Config</td>
      <td>Forces a higher-priority router to reclaim the HSRP Active gateway role upon boot or recovery.</td>
    </tr>
    <tr>
      <td><code>standby &lt;GRP&gt; priority &lt;VAL&gt;</code></td>
      <td>Interface / Subinterface Config</td>
      <td>Sets the HSRP router priority (0 to 255; default = 100) to control Active gateway election.</td>
    </tr>
    <tr>
      <td><code>switchport access vlan &lt;VLAN_ID&gt;</code></td>
      <td>Interface Configuration</td>
      <td>Assigns an untagged access switchport to a specific VLAN.</td>
    </tr>
    <tr>
      <td><code>switchport mode access | trunk</code></td>
      <td>Interface Configuration</td>
      <td>Statically configures an interface as a non-trunking access port or an 802.1Q trunk port.</td>
    </tr>
    <tr>
      <td><code>switchport mode dynamic desirable | auto</code></td>
      <td>Interface Configuration</td>
      <td>Configures Dynamic Trunking Protocol (DTP) negotiation mode on a switch interface.</td>
    </tr>
    <tr>
      <td><code>switchport nonegotiate</code></td>
      <td>Interface Configuration</td>
      <td>Disables Dynamic Trunking Protocol (DTP) frame transmission on an access or trunk interface.</td>
    </tr>
    <tr>
      <td><code>switchport port-security</code></td>
      <td>Interface Configuration</td>
      <td>Activates Port Security feature on a static access switchport.</td>
    </tr>
    <tr>
      <td><code>switchport port-security mac-address sticky</code></td>
      <td>Interface Configuration</td>
      <td>Configures port security to convert dynamically learned MAC addresses into static configuration entries.</td>
    </tr>
    <tr>
      <td><code>switchport port-security maximum &lt;COUNT&gt;</code></td>
      <td>Interface Configuration</td>
      <td>Sets the maximum number of secure MAC addresses allowed on a switch interface (default = 1).</td>
    </tr>
    <tr>
      <td><code>switchport port-security violation protect|restrict|shutdown</code></td>
      <td>Interface Configuration</td>
      <td>Defines the security action taken when an unauthorized MAC address connects to the switchport.</td>
    </tr>
    <tr>
      <td><code>switchport trunk allowed vlan &lt;VLAN_LIST&gt;</code></td>
      <td>Interface Configuration</td>
      <td>Defines the specific list of VLANs permitted to traverse an 802.1Q trunk link.</td>
    </tr>
    <tr>
      <td><code>switchport trunk native vlan &lt;VLAN_ID&gt;</code></td>
      <td>Interface Configuration</td>
      <td>Specifies the untagged Native VLAN for an 802.1Q trunk port (security best practice: change from VLAN 1).</td>
    </tr>
    <tr>
      <td><code>switchport voice vlan &lt;VLAN_ID&gt;</code></td>
      <td>Interface Configuration</td>
      <td>Configures the auxiliary Voice VLAN allowing 802.1p tagged VoIP traffic from an attached IP Phone.</td>
    </tr>
    <tr>
      <td><code>transport input ssh</code></td>
      <td>Line Configuration</td>
      <td>Enforces SSH as the only allowed incoming transport protocol on VTY management lines, blocking Telnet.</td>
    </tr>
    <tr>
      <td><code>username &lt;USER&gt; algorithm-type scrypt secret &lt;PASS&gt;</code></td>
      <td>Global Configuration</td>
      <td>Creates a local administrator user account protected with Type 9 scrypt cryptographic hashing.</td>
    </tr>
    <tr>
      <td><code>vlan &lt;VLAN_ID&gt;</code></td>
      <td>Global Configuration</td>
      <td>Creates a Virtual Local Area Network in the switch database and enters VLAN configuration mode.</td>
    </tr>
    <tr>
      <td><code>write memory</code></td>
      <td>Privileged EXEC</td>
      <td>Commits the active volatile RAM configuration (<code>running-config</code>) permanently into NVRAM (<code>startup-config</code>).</td>
    </tr>
  </tbody>
</table>
`;
