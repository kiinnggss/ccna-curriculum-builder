// module0.js - Module 0: Lab Environment & CLI Foundations
module.exports = `
<h1 class="module-header first-module" id="module-0">Module 0: Lab Environment & CLI Foundations</h1>

<div class="diagram-box">
+-----------------------------------------------------------------------------------+
|                            Cisco IOS Command Hierarchy                            |
|                                                                                   |
|  [ User EXEC Mode ]            Router>                                            |
|         |                      - Basic monitoring, ping, traceroute               |
|         v (Type 'enable')                                                         |
|  [ Privileged EXEC Mode ]      Router#                                            |
|         |                      - Full operational inspection, debug, reload, write|
|         v (Type 'configure terminal')                                             |
|  [ Global Config Mode ]        Router(config)#                                    |
|         |                      - System-wide parameters, hostnames, routing       |
|         +-----------------------+-----------------------+                         |
|         |                       |                       |                         |
|         v                       v                       v                         |
|  [ Interface Config ]    [ Line Config ]         [ Router Config ]                |
|  Router(config-if)#      Router(config-line)#    Router(config-router)#           |
|  - IP, speed, duplex     - Console, VTY, AUX     - OSPF, EIGRP, BGP               |
+-----------------------------------------------------------------------------------+
</div>

<h2 class="section-header">1. The Intuitive Analogy</h2>
<div class="callout callout-analogy">
  <div class="callout-title">Flight Simulator & Cockpit Access Clearances</div>
  <p>Imagine walking into the cockpit of a commercial wide-body airliner. Before touching any instrument, three physical and operational realities govern your environment:</p>
  <p><strong>1. Physical Controls & Telemetry Cables:</strong> You have high-pressure hydraulic lines, heavy electrical conduits, and delicate digital fly-by-wire buses. Plugging a high-voltage line into a digital sensor will fry the flight computer instantly.</p>
  <p><strong>2. Tiered Security Clearances:</strong> You cannot manipulate the engine fuel mixture from the passenger cabin. You start in the passenger area (<em>User EXEC</em>), enter the cockpit door with a master key (<em>Privileged EXEC</em>), and unbolt the maintenance bay panel to alter the avionics firmware (<em>Global Configuration</em>).</p>
  <p><strong>3. The Flight Simulator:</strong> No airline allows an engineer to test a radical hydraulic redesign on a live aircraft carrying 300 passengers. You test your configuration inside an exact digital twin flight simulator—<strong>Cisco Packet Tracer</strong>—where a catastrophic crash is resolved with a single click rather than an investigation.</p>
</div>

<h2 class="section-header">2. Deep-Dive Technical Theory</h2>

<h3 class="subsection-header">2.1 Physical Media Architecture & Hardware Anatomy</h3>
<p>Modern enterprise networks rely on three primary categories of physical Layer 1 media:</p>

<table>
  <thead>
    <tr>
      <th>Media Category</th>
      <th>Physical Standard</th>
      <th>Max Distance</th>
      <th>Bandwidth / Throughput</th>
      <th>Core Mechanism & Common Application</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>UTP Copper (Cat5e / Cat6 / Cat6a)</strong></td>
      <td>TIA/EIA-568-B RJ45 (8P8C)</td>
      <td>100 meters (328 ft)</td>
      <td>100 Mbps (Cat5) / 1 Gbps (Cat5e/6) / 10 Gbps (Cat6a)</td>
      <td>Differential signaling across 4 twisted pairs. Twisting cancels crosstalk and Electromagnetic Interference (EMI).</td>
    </tr>
    <tr>
      <td><strong>Single-Mode Fiber (SMF)</strong></td>
      <td>OS1 / OS2 (9 &mu;m core)</td>
      <td>10 km to 40 km+</td>
      <td>1 Gbps to 400 Gbps+</td>
      <td>Concentrated laser light operating at 1310 nm or 1550 nm. Negligible modal dispersion. Enterprise WAN / Campus backbones.</td>
    </tr>
    <tr>
      <td><strong>Multi-Mode Fiber (MMF)</strong></td>
      <td>OM1 / OM2 / OM3 / OM4 (50 or 62.5 &mu;m core)</td>
      <td>300 m to 550 m</td>
      <td>1 Gbps to 100 Gbps</td>
      <td>LED or Vertical-Cavity Surface-Emitting Laser (VCSEL) at 850 nm / 1300 nm. Susceptible to modal dispersion over long runs. Data centers & LAN risers.</td>
    </tr>
    <tr>
      <td><strong>Console / Rollover</strong></td>
      <td>RS-232 / USB Type-B / Type-C</td>
      <td>3 to 5 meters</td>
      <td>9600 to 115200 baud</td>
      <td>Out-of-Band (OOB) direct serial access to the UART controller. Bypasses the network stack for initial bootstrap and recovery.</td>
    </tr>
  </tbody>
</table>

<h3 class="subsection-header">2.2 Copper Cabling Pinouts: TIA/EIA 568A vs 568B</h3>
<p>Copper Ethernet utilizes two wiring standards defined by ANSI/TIA/EIA-568. The transmit (Tx) pairs are on pins 1 and 2, while the receive (Rx) pairs are on pins 3 and 6 (for 10/100Base-T):</p>
<ul>
  <li><strong>TIA/EIA 568B (De facto standard):</strong> Pin 1: Orange-White, Pin 2: Orange, Pin 3: Green-White, Pin 4: Blue, Pin 5: Blue-White, Pin 6: Green, Pin 7: Brown-White, Pin 8: Brown.</li>
  <li><strong>Straight-Through Cable:</strong> Both ends wired as 568B. Used between <em>unlike devices</em> (e.g., Switch to Router, Switch to PC, Switch to Server).</li>
  <li><strong>Crossover Cable:</strong> One end wired as 568A, the other as 568B (swapping pins 1/2 with 3/6). Used between <em>like devices</em> (e.g., Switch to Switch, Router to Router, PC to PC, PC to Router).</li>
  <li><strong>Auto-MDIX:</strong> Modern Cisco switchports automatically detect required Tx/Rx pin alignment and internally swap pairs, eliminating cable mismatch failures.</li>
</ul>

<h3 class="subsection-header">2.3 Cisco IOS Memory Subsystems & Boot Flow</h3>
<p>A Cisco network device is a specialized computing appliance containing four physical memory tiers:</p>

<div class="diagram-box">
+------------------------------------------------------------------------------------+
|                           Cisco Device Boot Sequence                               |
|                                                                                    |
|  [ Step 1: POST ] -------> [ Step 2: Bootstrap ] ------> [ Step 3: IOS Locate ]    |
|  ROM runs hardware         Bootstrap code located        Bootstrap finds IOS in    |
|  diagnostics (CPU,         in ROM executes and           Flash (or TFTP server)   |
|  interfaces, memory).      initializes hardware.         and loads it to RAM.      |
|                                                                    |               |
|                                                                    v               |
|  [ Ready CLI ] <---------- [ Step 5: Startup ] <------- [ Step 4: Config Reg ]     |
|  Router drops to           IOS parses startup-           IOS checks config-reg     |
|  User EXEC or setup        config into RAM as            value (e.g., 0x2102 vs   |
|  mode if unconfigured.     running-config.               0x2142 to bypass NVRAM).  |
+------------------------------------------------------------------------------------+
</div>

<ul>
  <li><strong>ROM (Read-Only Memory):</strong> Stores the Power-On Self Test (POST), Bootstrap loader microcode, and ROMmon (recovery operating mode). Non-volatile.</li>
  <li><strong>Flash Memory:</strong> High-capacity non-volatile storage holding compressed Cisco IOS images (<code>.bin</code> files) and system logs.</li>
  <li><strong>NVRAM (Non-Volatile RAM):</strong> Stores the permanent device configuration (<code>startup-config</code>) and the 16-bit Software Configuration Register.</li>
  <li><strong>RAM (Random Access Memory):</strong> Ultra-fast volatile memory holding the active working environment (<code>running-config</code>), Routing Table, ARP cache, MAC address table, and packet queues. Erased immediately upon power loss.</li>
</ul>

<h2 class="section-header">3. Math & Logic Breakdown: Configuration Register</h2>
<p>The Software Configuration Register is a 16-bit binary integer expressed in 4-digit hexadecimal notation (e.g., <code>0x2102</code>). It instructs the CPU bootloader how to behave during power initialization.</p>

<div class="diagram-box">
Hexadecimal Value:   0x2             1               0               2
Binary Equivalent: 0010 (Bits 15-12) 0001 (Bits 11-8) 0000 (Bits 7-4) 0010 (Bits 3-0)
</div>

<p><strong>Key Bit Functions:</strong></p>
<ul>
  <li><strong>Boot Field (Bits 0–3):</strong>
    <ul>
      <li><code>0x0</code> (<code>0000</code>): Drop straight into ROMmon mode (manual <code>boot</code> command required).</li>
      <li><code>0x1</code> (<code>0001</code>): Boot the very first IOS image found in internal Flash.</li>
      <li><code>0x2</code> to <code>0xF</code> (<code>0010</code> to <code>1111</code>): Parse <code>boot system</code> commands in <code>startup-config</code>; default to first Flash image.</li>
    </ul>
  </li>
  <li><strong>Bit 6 (Ignore NVRAM - <code>0x0040</code>):</strong>
    <ul>
      <li><code>0</code> (Standard value <code>0x2102</code>): Parse <code>startup-config</code> from NVRAM during boot.</li>
      <li><code>1</code> (Recovery value <code>0x2142</code>): <strong>Bypass NVRAM completely</strong>. The router boots with a factory-blank configuration in RAM, allowing an administrator to access Privileged EXEC without knowing passwords, copy <code>startup-config</code> into RAM, reset passwords, change register back to <code>0x2102</code>, and save.</li>
    </ul>
  </li>
</ul>

<h2 class="section-header">4. Cisco IOS CLI Master Reference</h2>
<pre><code><span class="cli-comment">! ============================================================================</span>
<span class="cli-comment">! CISCO IOS PRODUCTION BASELINE INITIALIZATION TEMPLATE</span>
<span class="cli-comment">! ============================================================================</span>

<span class="cli-comment">! Step 1: Elevate from User EXEC to Privileged EXEC</span>
<span class="cli-prompt">Router></span> <span class="cli-cmd">enable</span>

<span class="cli-comment">! Step 2: Enter Global Configuration Mode</span>
<span class="cli-prompt">Router#</span> <span class="cli-cmd">configure terminal</span>

<span class="cli-comment">! Step 3: Assign a standardized enterprise hostname</span>
<span class="cli-prompt">Router(config)#</span> <span class="cli-cmd">hostname HQ-CORE-RTR-01</span>

<span class="cli-comment">! Step 4: Disable automatic DNS broadcast resolution on mistyped commands</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">no ip domain-lookup</span>

<span class="cli-comment">! Step 5: Define system domain name (required for RSA key generation)</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">ip domain-name enterprise.internal</span>

<span class="cli-comment">! Step 6: Generate RSA cryptographic key pair (min 2048-bit for modern security)</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">crypto key generate rsa modulus 2048</span>

<span class="cli-comment">! Step 7: Enforce SSH Version 2 exclusively and configure session policies</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">ip ssh version 2</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">ip ssh time-out 60</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">ip ssh authentication-retries 3</span>

<span class="cli-comment">! Step 8: Create local administrator user with modern scrypt (Type 9) hash</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">username netadmin algorithm-type scrypt secret CiscoNetAdminPass2026!</span>

<span class="cli-comment">! Step 9: Configure Privileged EXEC secret with scrypt hash</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">enable algorithm-type scrypt secret MasterEnablePass2026!</span>

<span class="cli-comment">! Step 10: Enable reversible weak-password obfuscation for legacy cleartext items</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">service password-encryption</span>

<span class="cli-comment">! Step 11: Configure physical console line parameters</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">line console 0</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-line)#</span> <span class="cli-cmd">exec-timeout 5 0</span>            <span class="cli-comment">! Logout after 5 minutes idle</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-line)#</span> <span class="cli-cmd">logging synchronous</span>         <span class="cli-comment">! Prevent log interruptions during typing</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-line)#</span> <span class="cli-cmd">login local</span>                 <span class="cli-comment">! Authenticate against local username DB</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-line)#</span> <span class="cli-cmd">exit</span>

<span class="cli-comment">! Step 12: Configure Virtual Terminal (VTY) lines for remote SSH management</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">line vty 0 4</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-line)#</span> <span class="cli-cmd">exec-timeout 10 0</span>           <span class="cli-comment">! 10 minute idle timeout</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-line)#</span> <span class="cli-cmd">logging synchronous</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-line)#</span> <span class="cli-cmd">login local</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-line)#</span> <span class="cli-cmd">transport input ssh</span>         <span class="cli-comment">! Block Telnet completely; permit SSH only</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config-line)#</span> <span class="cli-cmd">exit</span>

<span class="cli-comment">! Step 13: Configure legal banner warning against unauthorized intrusion</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">banner motd ^C</span>
<span class="cli-comment">*******************************************************************************</span>
<span class="cli-comment">* UNAUTHORIZED ACCESS TO THIS SYSTEM IS STRICTLY PROHIBITED BY FEDERAL LAW.   *</span>
<span class="cli-comment">* ALL ACTIVITIES ARE MONITORED AND RECORDED. DISCONNECT IMMEDIATELY.          *</span>
<span class="cli-comment">*******************************************************************************</span>
<span class="cli-cmd">^C</span>

<span class="cli-comment">! Step 14: Save active volatile running-config permanently into NVRAM</span>
<span class="cli-prompt">HQ-CORE-RTR-01(config)#</span> <span class="cli-cmd">end</span>
<span class="cli-prompt">HQ-CORE-RTR-01#</span> <span class="cli-cmd">copy running-config startup-config</span>
<span class="cli-comment">Destination filename [startup-config]? [Enter]</span>
<span class="cli-output">Building configuration...</span>
<span class="cli-output">[OK]</span></code></pre>

<h2 class="section-header">5. Verification & Diagnostics</h2>
<p>Execute the following commands to inspect the hardware, operating system, and memory states:</p>

<pre><code><span class="cli-prompt">HQ-CORE-RTR-01#</span> <span class="cli-cmd">show version</span>
<span class="cli-output">Cisco IOS Software, ISR Software (X86_64_LINUX_IOSD-UNIVERSALK9-M), Version 17.3.4</span>
<span class="cli-output">ROM: IOS-XE ROMMON</span>
<span class="cli-output">HQ-CORE-RTR-01 uptime is 3 weeks, 2 days, 4 hours, 18 minutes</span>
<span class="cli-output">System image file is "bootflash:packages.conf"</span>
<span class="cli-output">cisco ISR4331/K9 with 1795898K/6147K bytes of physical memory.</span>
<span class="cli-output">3 Gigabit Ethernet interfaces</span>
<span class="cli-highlight">Configuration register is 0x2102</span>  <span class="cli-comment">&lt;-- Confirms normal NVRAM parsing on boot</span>

<span class="cli-prompt">HQ-CORE-RTR-01#</span> <span class="cli-cmd">show ip ssh</span>
<span class="cli-highlight">SSH Enabled - version 2.0</span>
<span class="cli-output">Authentication timeout: 60 secs; Authentication retries: 3</span>

<span class="cli-prompt">HQ-CORE-RTR-01#</span> <span class="cli-cmd">show file systems</span>
<span class="cli-output">File Systems:</span>
<span class="cli-output">     Size(b)     Free(b)      Type  Flags  Prefixes</span>
<span class="cli-output">* 3242000000  1843200000      disk     rw  bootflash:</span>
<span class="cli-output">      262144      254120     nvram     rw  nvram:</span></code></pre>

<h2 class="section-header">6. Hands-on Packet Tracer Lab Blueprint</h2>
<div class="diagram-box">
+------------------------------------------------------------------------------------+
|                         Lab 0-1: Topology Architecture                             |
|                                                                                    |
|  +--------------------+                         +--------------------+             |
|  |   Admin PC-01      |=========================|   HQ-CORE-RTR-01   |             |
|  |  (Console / OOB)   |  RS-232 to RJ45 Rollover|  Cisco ISR 4321    |             |
|  +--------------------+                         +--------------------+             |
|            |                                              |                        |
|            | Copper Straight-Through                      | Copper Straight-Through|
|            v                                              v                        |
|  +-------------------------------------------------------------------+             |
|  |                   HQ-ACC-SW-01 (Cisco Catalyst 2960)              |             |
|  +-------------------------------------------------------------------+             |
+------------------------------------------------------------------------------------+
</div>

<table>
  <thead>
    <tr>
      <th>Source Device</th>
      <th>Source Port</th>
      <th>Destination Device</th>
      <th>Destination Port</th>
      <th>Physical Medium</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Admin PC-01</td>
      <td>RS-232 (Serial)</td>
      <td>HQ-CORE-RTR-01</td>
      <td>Console (RJ45)</td>
      <td>Rollover Serial Cable</td>
    </tr>
    <tr>
      <td>Admin PC-01</td>
      <td>FastEthernet0</td>
      <td>HQ-ACC-SW-01</td>
      <td>FastEthernet0/1</td>
      <td>Copper Straight-Through (Cat6)</td>
    </tr>
    <tr>
      <td>HQ-CORE-RTR-01</td>
      <td>GigabitEthernet0/0/0</td>
      <td>HQ-ACC-SW-01</td>
      <td>GigabitEthernet0/1</td>
      <td>Copper Straight-Through (Cat6)</td>
    </tr>
  </tbody>
</table>

<p><strong>Step-by-Step Lab Tasks:</strong></p>
<ol>
  <li>Open Packet Tracer, place one ISR 4321 Router, one 2960 Switch, and one PC. Connect cables per the table.</li>
  <li>Click <strong>Admin PC-01</strong> &rarr; <strong>Desktop Tab</strong> &rarr; <strong>Terminal</strong>. Accept defaults (9600 baud, 8 data bits, no parity, 1 stop bit).</li>
  <li>When prompted <code>Would you like to enter the initial configuration dialog? [yes/no]:</code>, enter <code>no</code>.</li>
  <li>Apply the complete initialization template from Section 4.</li>
  <li>Save configuration with <code>copy running-config startup-config</code>.</li>
  <li>Reload the router using <code>reload</code> and confirm that your custom hostname and security banners persist.</li>
</ol>

<h2 class="section-header">7. Exam Traps, Troubleshooting Scenarios & Review Questions</h2>

<div class="callout callout-trap">
  <div class="callout-title">Critical Exam & Production Traps</div>
  <ul>
    <li><strong>The Destructive Copy Error:</strong> Executing <code>copy startup-config running-config</code> when intending to save. This merges the older NVRAM file into RAM, overwriting recent unsaved changes. Always use <code>copy running-config startup-config</code> or <code>write memory</code>.</li>
    <li><strong>The Forgotten 'login local' Command:</strong> Configuring <code>username admin secret Pass123!</code> and setting <code>line vty 0 4</code> with <code>transport input ssh</code>, but failing to enter <code>login local</code>. The device refuses SSH connections because no authentication mechanism is active on the line.</li>
    <li><strong>The Typo Hang:</strong> Failing to enter <code>no ip domain-lookup</code>. If you type <code>enabke</code> at the CLI, IOS treats it as a hostname and broadcasts DNS queries to <code>255.255.255.255</code>, locking the terminal for up to 60 seconds.</li>
  </ul>
</div>

<div class="question-box">
  <div class="question-title">Diagnostic Question 1</div>
  <p>An engineer executes <code>config-register 0x2142</code> on a core router and reboots. What behavior occurs?</p>
  <div class="question-options">
    A) The router boots into ROMmon mode immediately.<br/>
    B) The router boots into the first IOS image in Flash, completely ignoring the startup-config in NVRAM.<br/>
    C) The router erases the contents of Flash and NVRAM permanently.<br/>
    D) The router enters setup mode and forces password encryption.
  </div>
  <div class="answer-box">
    <span class="answer-badge">Correct Answer: B</span><br/>
    <strong>Technical Explanation:</strong> Bit 6 of the configuration register (<code>0x0040</code>) tells the CPU to ignore the contents of NVRAM during the boot cycle. The device boots clean into User EXEC mode without loading existing passwords or configurations, allowing password recovery.
  </div>
</div>

<div class="question-box">
  <div class="question-title">Diagnostic Question 2</div>
  <p>Which keyboard sequence aborts a hung terminal lookup or infinite ping on Cisco IOS?</p>
  <div class="question-options">
    A) Ctrl + C<br/>
    B) Ctrl + Z<br/>
    C) Ctrl + Shift + 6<br/>
    D) Esc + X
  </div>
  <div class="answer-box">
    <span class="answer-badge">Correct Answer: C</span><br/>
    <strong>Technical Explanation:</strong> <code>Ctrl + Shift + 6</code> (often documented as <code>Ctrl + ^</code>) sends a software interrupt signal to the Cisco IOS scheduler, terminating runaway diagnostic processes like DNS resolution broadcasts and traceroutes.
  </div>
</div>
`;
