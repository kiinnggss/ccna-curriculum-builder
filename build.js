// build.js - Master Assembly and PDF Compiler
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const styles = require('./styles');
const module0 = require('./module0');
const module1 = require('./module1');
const module2 = require('./module2');
const module3 = require('./module3');
const module4 = require('./module4');
const module5 = require('./module5');
const module6 = require('./module6');
const appendixA = require('./appendixA');
const appendixB = require('./appendixB');

console.log('[*] Assembling CCNA 200-301 Master Curriculum HTML Document...');

const coverPageHtml = `
<div class="cover-page">
  <div>
    <div class="cover-badge">Cisco Certified Network Associate &bull; Exam 200-301</div>
    <h1 class="cover-title">CCNA (200-301)<br/>Master Curriculum &amp; Practical Reference Guide</h1>
    <p class="cover-subtitle">The Complete, Single-Source Engineering Blueprint &bull; From First Principles to Enterprise Production</p>
  </div>

  <div class="cover-meta">
    <div class="cover-grid">
      <div class="cover-stat-box">
        <div class="cover-stat-title">Target Certification</div>
        <div class="cover-stat-val">Cisco CCNA 200-301</div>
      </div>
      <div class="cover-stat-box">
        <div class="cover-stat-title">Pedagogical Framework</div>
        <div class="cover-stat-val">First-Principles Engineering</div>
      </div>
      <div class="cover-stat-box">
        <div class="cover-stat-title">Curriculum Scope</div>
        <div class="cover-stat-val">Modules 0–6 + Appendices A &amp; B</div>
      </div>
      <div class="cover-stat-box">
        <div class="cover-stat-title">Author / Lead Architect</div>
        <div class="cover-stat-val">Principal Network Architect &amp; CCSI</div>
      </div>
    </div>
  </div>
</div>
`;

const tableOfContentsHtml = `
<div class="doc-container" style="page-break-before: always;">
  <h1 class="module-header" style="margin-top: 0;">Table of Contents</h1>
  <table style="margin-top: 20px;">
    <thead>
      <tr>
        <th style="width: 25%;">Module / Section</th>
        <th>Curriculum Description &amp; Core Technical Domains</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Module 0</strong></td>
        <td><strong>Lab Environment &amp; CLI Foundations:</strong> Hardware media anatomy, Cisco IOS memory hierarchy, configuration registers, password recovery, navigation shortcuts, production baseline templates.</td>
      </tr>
      <tr>
        <td><strong>Module 1</strong></td>
        <td><strong>Network Fundamentals &amp; Data Flow Life Cycle:</strong> OSI vs. TCP/IP, encapsulation/decapsulation, Layer 4 ports, Ethernet II/IPv4/TCP headers, CAM vs. Routing tables, Subnetting magic number mastery, IPv6 architecture, EUI-64, ARP, DNS, DHCP DORA.</td>
      </tr>
      <tr>
        <td><strong>Module 2</strong></td>
        <td><strong>Network Access, Layer 2 Switching &amp; Wireless:</strong> 802.1Q VLANs, Voice VLANs, DTP, CDP/LLDP, Rapid PVST+ (802.1w), Bridge ID calculation, PortFast/BPDU Guard, LACP EtherChannel, Split-MAC WLC/CAPWAP, WPA3 SAE.</td>
      </tr>
      <tr>
        <td><strong>Module 3</strong></td>
        <td><strong>IP Connectivity &amp; Enterprise Routing:</strong> Routing table decision tree (Longest Prefix Match, AD, Metric), Static &amp; Floating Static routes, Inter-VLAN routing (ROAS &amp; SVI), Single-Area OSPFv2 (7 states, DR/BDR, Cost calculation), HSRPv2 FHRP redundancy.</td>
      </tr>
      <tr>
        <td><strong>Module 4</strong></td>
        <td><strong>IP Services &amp; Network Management:</strong> Inside/Outside NAT/PAT Overload, DHCP Server &amp; Relay Agent (<code>ip helper-address</code>), NTP Stratum hierarchy, SNMPv3 USM AuthPriv, Syslog severity levels 0–7, QoS MQC (DSCP EF 46, LLQ Strict Priority Queuing).</td>
      </tr>
      <tr>
        <td><strong>Module 5</strong></td>
        <td><strong>Security Fundamentals &amp; Device Hardening:</strong> CIA Triad, TACACS+ vs. RADIUS AAA, Standard &amp; Extended ACLs, Wildcard mask math, Switchport Port Security (Sticky MAC/Err-disabled), DHCP Snooping &amp; Dynamic ARP Inspection (DAI), IPsec Site-to-Site VPN framework (IKE Phase 1/2, ESP).</td>
      </tr>
      <tr>
        <td><strong>Module 6</strong></td>
        <td><strong>Automation, Programmability &amp; SDN:</strong> Data/Control/Management plane separation, Cisco Catalyst Center (DNA Center), Cisco SD-WAN (vManage, vSmart, vBond, vEdge), SD-Access (LISP/VXLAN/TrustSec), REST APIs, CRUD to HTTP Verbs, JSON/XML/YAML syntax, Ansible/Puppet/Chef matrix, NETCONF/RESTCONF, Python 3 automation scripts.</td>
      </tr>
      <tr>
        <td><strong>Appendix A</strong></td>
        <td><strong>Subnetting &amp; Wildcard Mask Master Matrix:</strong> Complete 33-row reference covering <code>/0</code> through <code>/32</code> with Subnet Mask, Wildcard Mask, Total Hosts, Usable Hosts, Block Sizes, and Enterprise Applications.</td>
      </tr>
      <tr>
        <td><strong>Appendix B</strong></td>
        <td><strong>The Ultimate Cisco IOS Command Dictionary:</strong> Alphabetical compilation of every command across all modules with exact syntax, configuration mode, and operational descriptions.</td>
      </tr>
    </tbody>
  </table>
</div>
`;

const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>CCNA (200-301) Master Curriculum &amp; Practical Reference Guide</title>
  <style>
${styles}
  </style>
</head>
<body>
${coverPageHtml}
${tableOfContentsHtml}
<div class="doc-container">
${module0}
${module1}
${module2}
${module3}
${module4}
${module5}
${module6}
${appendixA}
${appendixB}
</div>
</body>
</html>`;

const outputPathHtml = 'C:/Users/Gbodimowo/CCNA_200-301_Master_Curriculum.html';
const outputPathPdf = 'C:/Users/Gbodimowo/CCNA_200-301_Master_Curriculum.pdf';

fs.writeFileSync(outputPathHtml, fullHtml, 'utf8');
console.log(`[+] HTML written successfully to: ${outputPathHtml}`);

console.log('[*] Compiling PDF via Headless Chrome...');
const chromePath = 'C:\\\\Program Files\\\\Google\\\\Chrome\\\\Application\\\\chrome.exe';
const chromeCmd = `"${chromePath}" --headless=new --disable-gpu --run-all-compositor-stages-before-draw --print-to-pdf="${outputPathPdf}" --no-pdf-header-footer "${outputPathHtml}"`;

try {
  execSync(chromeCmd, { stdio: 'inherit' });
  const stats = fs.statSync(outputPathPdf);
  console.log(`[+] PDF Compilation SUCCESS! File size: ${(stats.size / 1024 / 1024).toFixed(2)} MB`);
  console.log(`[+] PDF Path: ${outputPathPdf}`);
} catch (err) {
  console.error('[-] Error compiling PDF with Chrome:', err);
}
