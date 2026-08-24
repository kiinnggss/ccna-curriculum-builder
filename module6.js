// module6.js - Module 6: Automation, Programmability & Software-Defined Networking
module.exports = `
<h1 class="module-header" id="module-6">Module 6: Automation, Programmability & Software-Defined Networking</h1>

<div class="diagram-box">
+-----------------------------------------------------------------------------------+
|                        SDN Controller Architecture & API Planes                   |
|                                                                                   |
|  [ Business Applications / IT Orchestration / Python Scripts / Ansible ]          |
|                                      |                                            |
|                                      v Northbound APIs (REST / HTTPS / JSON)      |
|  +-----------------------------------------------------------------------------+  |
|  |                     CENTRALIZED SDN CONTROLLER                              |  |
|  |      (Cisco Catalyst Center / SD-WAN vManage / Cisco ACI APIC)              |  |
|  |   - Centralized Control Plane Intelligence & Topology Calculation           |  |
|  |   - Policy Engine, Machine Learning Assurance & Microsegmentation           |  |
|  +-----------------------------------------------------------------------------+  |
|                                      |                                            |
|                                      v Southbound APIs (NETCONF / RESTCONF / gNMI)|
|  +---------------------+   +---------------------+   +---------------------+      |
|  |   Edge Router 01    |   |   Core Switch 01    |   |   Access Switch 01  |      |
|  |  (Data Plane ASICs) |   |  (Data Plane ASICs) |   |  (Data Plane ASICs) |      |
|  +---------------------+   +---------------------+   +---------------------+      |
+-----------------------------------------------------------------------------------+
</div>

<h2 class="section-header">1. The Intuitive Analogy</h2>
<div class="callout callout-analogy">
  <div class="callout-title">The Air Traffic Control Tower & Robotic Auto Plant</div>
  <p>Consider the difference between a traditional highway system and an automated airport network:</p>
  <p><strong>1. Traditional Networking (1,000 Independent Drivers):</strong> Every car has an individual human driver who watches the road, decides which exit to take, and changes their own tires. If the city wants to change the speed limit across 10,000 streets, an official must drive out to every single pole and manually unscrew each sign (Individual CLI configuration).</p>
  <p><strong>2. Software-Defined Networking / SDN (Air Traffic Control):</strong> The airplanes in flight do not calculate radar separation themselves. The central Air Traffic Control tower (<strong>Centralized Control Plane</strong>) monitors all aircraft, computes flight corridors, and transmits exact instructions to autopilot systems (<strong>Data Plane Forwarding ASICs</strong>). The pilot focuses purely on flying.</p>
  <p><strong>3. REST APIs (The Universal Restaurant Menu):</strong> When you order food at a restaurant, you do not walk into the kitchen and operate the stove. You look at a standardized menu (API Specification), make a request: <em>"GET Table 4 Dinner"</em>, and the kitchen returns a standardized dish enclosed in a clean container (JSON payload).</p>
  <p><strong>4. Configuration Management (Automated Assembly Line Robots):</strong> Instead of 500 mechanics manually tightening bolts with wrenches, an automated robotic assembly script (Ansible Playbook) builds 1,000 identical, flaw-free vehicles with a single push of a button.</p>
</div>

<h2 class="section-header">2. Deep-Dive Technical Theory</h2>

<h3 class="subsection-header">2.1 Network Planes of Operation</h3>
<p>Modern network architectures divide device operations into three distinct planes:</p>

<table>
  <thead>
    <tr>
      <th>Network Plane</th>
      <th>Primary Operational Responsibility</th>
      <th>Hardware / Software Component</th>
      <th>Protocols &amp; Technologies</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Data Plane (Forwarding Plane)</strong></td>
      <td>Moves user data packets from ingress interface to egress interface at wire speed.</td>
      <td>Specialized hardware ASICs, TCAM, Network Processors, Cisco Express Forwarding (CEF).</td>
      <td>FIB / LFIB lookup, MAC address learning/filtering, 802.1Q tagging, IP checksum recalculation, TTL decrement.</td>
    </tr>
    <tr>
      <td><strong>Control Plane</strong></td>
      <td>Determines <em>how</em> traffic should be forwarded; exchanges topology state with peers.</td>
      <td>General-purpose CPU running routing protocol daemons and control processes.</td>
      <td>OSPF, EIGRP, BGP, STP BPDUs, ARP resolution, LDP, HSRP hellos. (In SDN, shifted to the controller).</td>
    </tr>
    <tr>
      <td><strong>Management Plane</strong></td>
      <td>Enables administrative configuration, monitoring, and telemetry collection.</td>
      <td>CPU management daemon, cryptographic subsystems.</td>
      <td>SSHv2, Telnet, SNMPv3, Syslog, HTTPS Web GUI, NETCONF (830), RESTCONF (443), REST APIs.</td>
    </tr>
  </tbody>
</table>

<h3 class="subsection-header">2.2 Cisco Software-Defined Architectures</h3>

<h4 class="subsubsection-header">1. Cisco Catalyst Center (formerly Cisco DNA Center)</h4>
<p>The enterprise SDN controller for campus LAN and wireless networks. Structured into four core functional pillars:</p>
<ul>
  <li><strong>Design:</strong> Define global network settings, device credentials, IP pools, and site hierarchies (Buildings/Floors).</li>
  <li><strong>Policy:</strong> Enforce group-based access control policies, Virtual Networks (VNs), and QoS profiles.</li>
  <li><strong>Provision:</strong> Automated Zero-Touch Provisioning (Plug-and-Play / PnP), image deployment (SWIM), and fabric deployment.</li>
  <li><strong>Assurance:</strong> Uses Artificial Intelligence and Machine Learning (AI/ML) telemetry to provide predictive analytics, root-cause analysis, and health scoring for clients and network nodes.</li>
</ul>

<h4 class="subsubsection-header">2. Cisco SD-WAN (Viptela Architecture)</h4>

<div class="diagram-box">
+-----------------------------------------------------------------------------------+
|                        Cisco SD-WAN 4-Plane Architecture                          |
|                                                                                   |
|  [ Orchestration Plane ] ---> vBond Orchestrator (Initial auth, NAT traversal)   |
|  [ Management Plane ]    ---> vManage (Single pane of glass GUI / REST APIs)       |
|  [ Control Plane ]       ---> vSmart Controller (Runs Overlay Management Protocol)|
|  [ Data Plane ]          ---> vEdge / cEdge Routers (IPsec Data Overlay Fabric)    |
+-----------------------------------------------------------------------------------+
</div>

<h4 class="subsubsection-header">3. Cisco SD-Access (Software-Defined Access) Fabric</h4>
<ul>
  <li><strong>Control Plane Protocol: LISP (Locator/ID Separation Protocol - RFC 6830):</strong> Separates device identity (Endpoint Identifier - EID) from current topological location (Routing Locator - RLOC), eliminating the need for flooding broadcasts across the core.</li>
  <li><strong>Data Plane Encapsulation: VXLAN (Virtual Extensible LAN - RFC 7348):</strong> Encapsulates Layer 2 Ethernet frames inside Layer 4 UDP packets (Port <code>4789</code>), extending Layer 2 domains across routed Layer 3 underlays. Provides 16 million 24-bit Virtual Network Identifiers (VNIs) vs 4,096 legacy VLANs.</li>
  <li><strong>Policy Plane: Cisco TrustSec (Security Group Tags - SGTs):</strong> Embeds a 16-bit security group tag into the VXLAN header, enforcing microsegmentation independent of IP addresses or VLANs.</li>
</ul>

<h3 class="subsection-header">2.3 REST APIs & HTTP Verbs</h3>
<p>Representational State Transfer (REST) is an architectural style utilizing standard HTTP methods to interact with network resources.</p>

<p><strong>The 6 REST Architectural Constraints:</strong> Client-Server Separation, Statelessness, Cacheability, Layered System, Uniform Interface, Code on Demand (Optional).</p>

<table>
  <thead>
    <tr>
      <th>HTTP Verb</th>
      <th>CRUD Operation</th>
      <th>Idempotent?</th>
      <th>Operational Function & Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>GET</strong></td>
      <td>Read / Retrieve</td>
      <td><strong>Yes</strong></td>
      <td>Retrieves resource representation (e.g., fetch switch interface list). Never modifies state.</td>
    </tr>
    <tr>
      <td><strong>POST</strong></td>
      <td>Create</td>
      <td>No</td>
      <td>Creates a brand new resource (e.g., create a new VLAN or generate an auth token).</td>
    </tr>
    <tr>
      <td><strong>PUT</strong></td>
      <td>Update / Replace</td>
      <td><strong>Yes</strong></td>
      <td>Completely replaces the existing target resource with the uploaded payload.</td>
    </tr>
    <tr>
      <td><strong>PATCH</strong></td>
      <td>Partial Update</td>
      <td>No</td>
      <td>Applies partial modifications to a resource (e.g., modify only the description of an interface).</td>
    </tr>
    <tr>
      <td><strong>DELETE</strong></td>
      <td>Delete</td>
      <td><strong>Yes</strong></td>
      <td>Removes the specified target resource completely.</td>
    </tr>
  </tbody>
</table>

<p><strong>Essential HTTP Status Codes:</strong></p>
<ul>
  <li><code>200 OK</code>: Request succeeded; data returned in body.</li>
  <li><code>201 Created</code>: Resource successfully created (typical response to <code>POST</code>).</li>
  <li><code>204 No Content</code>: Request succeeded, but response body is empty (typical response to <code>DELETE</code>).</li>
  <li><code>400 Bad Request</code>: Malformed syntax or invalid JSON payload.</li>
  <li><code>401 Unauthorized</code>: Authentication required or invalid/expired API token.</li>
  <li><code>403 Forbidden</code>: Authenticated, but user lacks administrative permissions for this resource.</li>
  <li><code>404 Not Found</code>: URI resource endpoint does not exist.</li>
  <li><code>500 Internal Server Error</code>: Server or controller crashed while processing request.</li>
  <li><code>503 Service Unavailable</code>: Controller temporarily overloaded or undergoing maintenance.</li>
</ul>

<h3 class="subsection-header">2.4 Data Encoding Formats: JSON vs. XML vs. YAML</h3>
<p>Below is a precise, side-by-side comparison of the exact same network interface configuration structured in the three primary data modeling formats:</p>

<div class="diagram-box">
1. JSON (JavaScript Object Notation - RFC 8259)
{
  "ietf-interfaces:interface": {
    "name": "GigabitEthernet0/0/1",
    "description": "Primary-WAN-Uplink",
    "enabled": true,
    "ipv4": {
      "address": [
        {
          "ip": "203.0.113.2",
          "netmask": "255.255.255.252"
        }
      ]
    }
  }
}

2. XML (Extensible Markup Language - W3C Standard)
&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;ietf-interfaces:interface xmlns:ietf-interfaces="urn:ietf:params:xml:ns:yang:ietf-interfaces"&gt;
  &lt;name&gt;GigabitEthernet0/0/1&lt;/name&gt;
  &lt;description&gt;Primary-WAN-Uplink&lt;/description&gt;
  &lt;enabled&gt;true&lt;/enabled&gt;
  &lt;ipv4&gt;
    &lt;address&gt;
      &lt;ip&gt;203.0.113.2&lt;/ip&gt;
      &lt;netmask&gt;255.255.255.252&lt;/netmask&gt;
    &lt;/address&gt;
  &lt;/ipv4&gt;
&lt;/ietf-interfaces:interface&gt;

3. YAML (YAML Ain't Markup Language)
---
ietf-interfaces:interface:
  name: GigabitEthernet0/0/1
  description: Primary-WAN-Uplink
  enabled: true
  ipv4:
    address:
      - ip: 203.0.113.2
        netmask: 255.255.255.252
</div>

<h3 class="subsection-header">2.5 Configuration Management Tools Matrix</h3>

<table>
  <thead>
    <tr>
      <th>Tool</th>
      <th>Architecture</th>
      <th>Transport Protocol</th>
      <th>Push vs. Pull Model</th>
      <th>Configuration Language</th>
      <th>Core Mechanism &amp; State</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Ansible</strong></td>
      <td><strong>Agentless</strong> (No software on switch)</td>
      <td><strong>SSH / NETCONF</strong></td>
      <td><strong>Push</strong> (Control station sends configs)</td>
      <td><strong>YAML Playbooks</strong></td>
      <td>Idempotent; modules execute Python/CLI over standard SSH.</td>
    </tr>
    <tr>
      <td><strong>Puppet</strong></td>
      <td><strong>Agent-based</strong> (Puppet Agent installed)</td>
      <td><strong>HTTPS (TCP 8140)</strong></td>
      <td><strong>Pull</strong> (Nodes poll Master every 30m)</td>
      <td><strong>Puppet DSL / Ruby</strong> (Manifests)</td>
      <td>Declarative; enforces desired state via Puppet Master.</td>
    </tr>
    <tr>
      <td><strong>Chef</strong></td>
      <td><strong>Agent-based</strong> (Chef Client installed)</td>
      <td><strong>HTTPS (TCP 443)</strong></td>
      <td><strong>Pull</strong> (Client polls Chef Server)</td>
      <td><strong>Ruby DSL</strong> (Cookbooks &amp; Recipes)</td>
      <td>Procedural / Imperative; executes step-by-step instructions.</td>
    </tr>
    <tr>
      <td><strong>SaltStack</strong></td>
      <td><strong>Agent-based or Agentless</strong> (Minion or Salt-SSH)</td>
      <td><strong>ZeroMQ (TCP 4505/4506)</strong> / SSH</td>
      <td><strong>Push &amp; Event-Driven</strong></td>
      <td><strong>YAML / Python</strong> (State Files)</td>
      <td>High-speed message bus for real-time orchestration.</td>
    </tr>
  </tbody>
</table>

<h2 class="section-header">3. Math & Logic Breakdown: Data Parsing Trees</h2>
<p>When parsing JSON payloads programmatically, understanding data types is essential:</p>
<ul>
  <li><strong>Object / Dictionary (<code>{ ... }</code>):</strong> Unordered key-value pairs accessed via key name (e.g., <code>data["ietf-interfaces:interface"]["name"]</code>).</li>
  <li><strong>Array / List (<code>[ ... ]</code>):</strong> Ordered collections indexed by zero-based integer (e.g., <code>data["ipv4"]["address"][0]["ip"]</code>).</li>
  <li><strong>Scalar Values:</strong> String (<code>"203.0.113.2"</code>), Number (<code>443</code>), Boolean (<code>true</code> / <code>false</code>), Null (<code>null</code>).</li>
</ul>

<h2 class="section-header">4. Cisco IOS & Programmability Master Reference</h2>

<pre><code><span class="cli-comment">! ============================================================================</span>
<span class="cli-comment">! 1. ENABLING MODEL-DRIVEN PROGRAMMABILITY ON CISCO IOS XE</span>
<span class="cli-comment">! ============================================================================</span>

<span class="cli-prompt">HQ-CORE-RTR-01#</span> <span class="cli-cmd">configure terminal</span>

<span class="cli-comment">! Enable NETCONF Subsystem over SSH (RFC 6241 - Port 830)</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">netconf-yang</span>

<span class="cli-comment">! Enable RESTCONF Subsystem over HTTPS (RFC 8040 - Port 443)</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">restconf</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">ip http secure-server</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">end</span></code></pre>

<pre><code><span class="cli-comment"># ============================================================================</span>
<span class="cli-comment"># 2. PYTHON 3 AUTOMATION SCRIPT: CISCO CATALYST CENTER REST API</span>
<span class="cli-comment"># ============================================================================</span>

<span class="cli-cmd">import</span> requests
<span class="cli-cmd">import</span> json
<span class="cli-cmd">from</span> requests.auth <span class="cli-cmd">import</span> HTTPBasicAuth

<span class="cli-comment"># Disable SSL verification warnings for sandbox testing</span>
requests.packages.urllib3.disable_warnings()

DNAC_IP = <span class="cli-output">"sandboxdnac.cisco.com"</span>
DNAC_USER = <span class="cli-output">"devnetuser"</span>
DNAC_PASSWORD = <span class="cli-output">"Cisco123!"</span>

<span class="cli-comment"># Step 1: Authenticate and obtain JWT Token via POST request</span>
auth_url = f<span class="cli-output">"https://{DNAC_IP}/dna/system/api/v1/auth/token"</span>
auth_headers = {<span class="cli-output">"Content-Type"</span>: <span class="cli-output">"application/json"</span>, <span class="cli-output">"Accept"</span>: <span class="cli-output">"application/json"</span>}

token_response = requests.post(
    auth_url,
    auth=HTTPBasicAuth(DNAC_USER, DNAC_PASSWORD),
    headers=auth_headers,
    verify=False
)

token = token_response.json()[<span class="cli-output">"Token"</span>]
print(f<span class="cli-highlight">"[+] Successfully Authenticated! Token: {token[:20]}..."</span>)

<span class="cli-comment"># Step 2: Retrieve Network Device Inventory via GET request</span>
device_url = f<span class="cli-output">"https://{DNAC_IP}/dna/intent/api/v1/network-device"</span>
req_headers = {
    <span class="cli-output">"X-Auth-Token"</span>: token,
    <span class="cli-output">"Content-Type"</span>: <span class="cli-output">"application/json"</span>,
    <span class="cli-output">"Accept"</span>: <span class="cli-output">"application/json"</span>
}

device_response = requests.get(device_url, headers=req_headers, verify=False)
device_list = device_response.json()[<span class="cli-output">"response"</span>]

<span class="cli-comment"># Step 3: Parse and Display Device Telemetry</span>
print(<span class="cli-output">f"{'HOSTNAME':&lt;25} {'MANAGEMENT IP':&lt;18} {'PLATFORM':&lt;20} {'SOFTWARE VERSION'}"</span>)
print(<span class="cli-output">"-"</span> * 80)
for dev in device_list:
    hostname = dev.get(<span class="cli-output">"hostname"</span>, <span class="cli-output">"Unknown"</span>)
    mgmt_ip = dev.get(<span class="cli-output">"managementIpAddress"</span>, <span class="cli-output">"Unknown"</span>)
    platform = dev.get(<span class="cli-output">"platformId"</span>, <span class="cli-output">"Unknown"</span>)
    software = dev.get(<span class="cli-output">"softwareVersion"</span>, <span class="cli-output">"Unknown"</span>)
    print(f<span class="cli-highlight">"{hostname:&lt;25} {mgmt_ip:&lt;18} {platform:&lt;20} {software}"</span>)</code></pre>

<h2 class="section-header">5. Verification & Diagnostics</h2>
<pre><code><span class="cli-prompt">HQ-CORE-RTR-01#</span> <span class="cli-cmd">show netconf-yang status</span>
<span class="cli-highlight">netconf-yang: ENABLED</span>
<span class="cli-output">ssh port: 830</span>
<span class="cli-output">status: READY</span>

<span class="cli-prompt">HQ-CORE-RTR-01#</span> <span class="cli-cmd">show platform software yang-management process</span>
<span class="cli-output">Process       State       PID</span>
<span class="cli-output">---------------------------------</span>
<span class="cli-output">confd         Running     12430</span>
<span class="cli-output">nesd          Running     12431</span>
<span class="cli-highlight">restconf      Running     12432</span></code></pre>

<h2 class="section-header">6. Hands-on Packet Tracer / DevNet Lab Blueprint</h2>
<div class="diagram-box">
+------------------------------------------------------------------------------------+
|                         Lab 6-1: Automation &amp; Programmability Lab                  |
|                                                                                    |
|  [ DevNet Workstation ]                                                            |
|  - Python 3.10 Runtime                                                             |
|  - Requests / Netmiko Libraries                                                    |
|  - VS Code &amp; Postman API Client                                                   |
|          |                                                                         |
|          v HTTPS REST API (Port 443 / JSON)                                        |
|  +-------------------------------------------------------------------+             |
|  |                 Cisco Catalyst Center REST Controller             |             |
|  |                 IP: 192.168.100.10 (API Endpoint)                 |             |
|  +-------------------------------------------------------------------+             |
|                                  | NETCONF / RESTCONF                              |
|                                  v                                                 |
|                 [ Enterprise Switch &amp; Router Fabric ]                              |
+------------------------------------------------------------------------------------+
</div>

<p><strong>Step-by-Step Lab Tasks:</strong></p>
<ol>
  <li>Open Postman on your management workstation. Create a new collection named <code>Cisco_Catalyst_Center_API</code>.</li>
  <li>Create a <code>POST</code> request to <code>https://sandboxdnac.cisco.com/dna/system/api/v1/auth/token</code> with Basic Auth credentials. Inspect the returned JSON payload and copy the <code>Token</code> value.</li>
  <li>Create a <code>GET</code> request to <code>https://sandboxdnac.cisco.com/dna/intent/api/v1/network-device</code>. Add header <code>X-Auth-Token</code> with your token. Execute the request and verify the <code>200 OK</code> status code.</li>
  <li>Execute the Python script provided in Section 4 to parse the returned JSON list programmatically into a terminal table.</li>
</ol>

<h2 class="section-header">7. Exam Traps, Troubleshooting Scenarios & Review Questions</h2>

<div class="callout callout-trap">
  <div class="callout-title">Automation & SDN Exam Traps</div>
  <ul>
    <li><strong>Ansible vs. Puppet/Chef Transport:</strong> Ansible is <strong>Agentless</strong> and uses <strong>SSH</strong> (Push model). Puppet and Chef require an <strong>Agent</strong> installed on the managed node and use <strong>HTTPS</strong> (Pull model).</li>
    <li><strong>CRUD to HTTP Verb Mapping:</strong> Do not mix up <code>POST</code> (Create) with <code>PUT</code> (Replace/Update) or <code>PATCH</code> (Partial modification).</li>
    <li><strong>Data Format Formatting Syntax:</strong> JSON uses curly braces <code>{}</code> for objects and square brackets <code>[]</code> for arrays. YAML relies strictly on <strong>exact whitespace indentation</strong>; using tabs instead of spaces in YAML invalidates the file instantly.</li>
  </ul>
</div>

<div class="question-box">
  <div class="question-title">Diagnostic Question 1</div>
  <p>Which of the following configuration management tools operates without installing an agent on network switches and pushes configuration playbooks using standard SSH?</p>
  <div class="question-options">
    A) Puppet<br/>
    B) Chef<br/>
    C) Ansible<br/>
    D) SaltStack with Minions
  </div>
  <div class="answer-box">
    <span class="answer-badge">Correct Answer: C</span><br/>
    <strong>Technical Explanation:</strong> Ansible is an agentless configuration management engine that pushes instructions formatted in YAML playbooks over standard SSH connections, making it natively compatible with Cisco IOS/IOS-XE without requiring guest agent software.
  </div>
</div>
`;
