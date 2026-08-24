# AI AGENT PROMPT & REPOSITORY CONTEXT: CCNA Curriculum Compiler

> **INSTRUCTION FOR INCOMING AI AGENT:**  
> You are continuing development or maintenance on **`ccna-curriculum-builder`** (origin folder: `ccna_build`).  
> Read this document completely to understand the project origins, architecture, data flow, and commands.

---

## 1. Project Origin & Purpose
- **Origin:** Created as Phase 1 of the CCNA Mastery ecosystem.
- **Core Mission:** Compile the comprehensive Cisco CCNA (200-301) engineering curriculum from modular CommonJS data files into a single, high-fidelity HTML master document and PDF reference guide.
- **Pedagogical Philosophy:** First-principles network engineering. Zero fluff, precise packet-level mechanics, step-by-step CLI commands, and enterprise production best practices.

---

## 2. File & Module Structure

| File | Domain / Topic | Exam Weight | Key Content |
|---|---|---|---|
| `build.js` | **Master Assembly Engine** | - | Merges styles, cover page, table of contents, modules 0–6, and appendices A & B into master HTML/PDF. |
| `styles.js` | **Document Design System** | - | High-density typography, print stylesheets, code block themes, and callout box formatting. |
| `module0.js` | **Cisco CLI Foundations** | ~5% | IOS modes (User EXEC, Priv EXEC, Global Config, Interface, Line, OSPF), basic navigation, keyboard shortcuts, memory architecture (RAM vs NVRAM). |
| `module1.js` | **Network Fundamentals** | ~20% | OSI & TCP/IP stack, frame/packet encapsulation, IPv4 addressing, binary/decimal conversion, VLSM subnetting, IPv6 architecture & SLAAC. |
| `module2.js` | **Switching & STP** | ~20% | Layer 2 forwarding, MAC table learning, 802.1Q VLANs, trunking, Native VLAN, VTP, STP (802.1D), RSTP (802.1w), PortFast, BPDU Guard, EtherChannel (LACP/PAgP). |
| `module3.js` | **IP Routing & OSPF** | ~25% | Routing table logic (Longest Prefix Match, Administrative Distance, Metric), Static & Default routes, Single & Multi-Area OSPFv2, DR/BDR election, HSRP redundancy. |
| `module4.js` | **IP Services & NAT** | ~10% | DHCP server/relay configuration, Static NAT, Dynamic NAT, PAT (Overload), NTP synchronization, DNS resolution, SNMP monitoring, Syslog levels. |
| `module5.js` | **Security Fundamentals** | ~15% | Standard & Extended ACLs, Port Security (protect/restrict/shutdown), DHCP Snooping, Dynamic ARP Inspection (DAI), AAA basics, line hardening. |
| `module6.js` | **Automation & Programmability** | ~10% | SDN architecture (Overlay/Underlay, Cisco DNA Center), REST APIs, JSON/YAML/XML parsing, Puppet/Chef/Ansible configuration management. |
| `appendixA.js` | **IOS CLI Command Reference** | - | Quick-lookup cheat sheet of essential Cisco IOS commands. |
| `appendixB.js` | **Subnetting & Hex Reference** | - | Subnet masks, wildcard masks, CIDR prefix charts, and binary-to-hex conversion tables. |

---

## 3. How to Run & Build on Linux / macOS / Windows

```bash
# 1. Install dependencies (if needed)
npm install

# 2. Run the compiler
node build.js
# or
npm run build
```

---

## 4. Guidelines for Future AI Agents
1. **Preserve First-Principles Rigor:** When adding or updating topics in `moduleN.js`, maintain accurate Cisco IOS syntax, real-world packet flow explanations, and clear CLI output examples.
2. **Formatting Standards:** Ensure all HTML tags exported by each module are valid and compatible with the styles defined in `styles.js`.
3. **Cross-Project Consistency:** The curriculum written here directly feeds into the `ccna-studio` TypeScript data modules (`src/data/modules/moduleN.ts`). Any curriculum expansions should be synchronized.
