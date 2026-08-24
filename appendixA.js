// appendixA.js - Appendix A: The CCNA Subnetting & Wildcard Mask Master Matrix
module.exports = `
<h1 class="module-header" id="appendix-a">Appendix A: The CCNA Subnetting &amp; Wildcard Mask Master Matrix</h1>

<p>This master matrix is the definitive reference for all 33 IPv4 prefix lengths (<code>/0</code> through <code>/32</code>). It details the standard dotted-decimal Subnet Mask, inverted Wildcard Mask, total mathematical addresses ($2^{32-\text{prefix}}$), usable host count ($2^{32-\text{prefix}} - 2$ where applicable), the Magic Number block size in the interesting octet, and primary enterprise applications.</p>

<table>
  <thead>
    <tr>
      <th>CIDR</th>
      <th>Subnet Mask</th>
      <th>Wildcard Mask</th>
      <th>Total Addresses</th>
      <th>Usable Hosts</th>
      <th>Block Size</th>
      <th>Standard Enterprise Application / Use Case</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>/0</strong></td>
      <td>0.0.0.0</td>
      <td>255.255.255.255</td>
      <td>4,294,967,296</td>
      <td>4,294,967,294</td>
      <td>256 (Octet 1)</td>
      <td>Default Route (Gateway of Last Resort: 0.0.0.0 0.0.0.0); Match All IP space</td>
    </tr>
    <tr>
      <td><strong>/1</strong></td>
      <td>128.0.0.0</td>
      <td>127.255.255.255</td>
      <td>2,147,483,648</td>
      <td>2,147,483,646</td>
      <td>128 (Octet 1)</td>
      <td>Large-scale Internet routing table aggregation; BGP half-Internet splitting</td>
    </tr>
    <tr>
      <td><strong>/2</strong></td>
      <td>192.0.0.0</td>
      <td>63.255.255.255</td>
      <td>1,073,741,824</td>
      <td>1,073,741,822</td>
      <td>64 (Octet 1)</td>
      <td>Regional Internet Registry (RIR) supernet allocation</td>
    </tr>
    <tr>
      <td><strong>/3</strong></td>
      <td>224.0.0.0</td>
      <td>31.255.255.255</td>
      <td>536,870,912</td>
      <td>536,870,910</td>
      <td>32 (Octet 1)</td>
      <td>Global routing aggregation; Class A supernetting</td>
    </tr>
    <tr>
      <td><strong>/4</strong></td>
      <td>240.0.0.0</td>
      <td>15.255.255.255</td>
      <td>268,435,456</td>
      <td>268,435,454</td>
      <td>16 (Octet 1)</td>
      <td>Historical Class E Experimental space definition (240.0.0.0/4)</td>
    </tr>
    <tr>
      <td><strong>/5</strong></td>
      <td>248.0.0.0</td>
      <td>7.255.255.255</td>
      <td>134,217,728</td>
      <td>134,217,726</td>
      <td>8 (Octet 1)</td>
      <td>ISP core routing summarization</td>
    </tr>
    <tr>
      <td><strong>/6</strong></td>
      <td>252.0.0.0</td>
      <td>3.255.255.255</td>
      <td>67,108,864</td>
      <td>67,108,862</td>
      <td>4 (Octet 1)</td>
      <td>ISP supernetting</td>
    </tr>
    <tr>
      <td><strong>/7</strong></td>
      <td>254.0.0.0</td>
      <td>1.255.255.255</td>
      <td>33,554,432</td>
      <td>33,554,430</td>
      <td>2 (Octet 1)</td>
      <td>IPv6 ULA equivalent boundary; Large telco backbone blocks</td>
    </tr>
    <tr>
      <td><strong>/8</strong></td>
      <td>255.0.0.0</td>
      <td>0.255.255.255</td>
      <td>16,777,216</td>
      <td>16,777,214</td>
      <td>1 (Octet 1)</td>
      <td>Class A default network; RFC 1918 Private block (10.0.0.0/8); Loopback (127.0.0.0/8)</td>
    </tr>
    <tr>
      <td><strong>/9</strong></td>
      <td>255.128.0.0</td>
      <td>0.127.255.255</td>
      <td>8,388,608</td>
      <td>8,388,606</td>
      <td>128 (Octet 2)</td>
      <td>Class A subnetting for multinational enterprise divisions</td>
    </tr>
    <tr>
      <td><strong>/10</strong></td>
      <td>255.192.0.0</td>
      <td>0.63.255.255</td>
      <td>4,194,304</td>
      <td>4,194,302</td>
      <td>64 (Octet 2)</td>
      <td>Carrier-Grade NAT (CGNAT) space (RFC 6598: 100.64.0.0/10)</td>
    </tr>
    <tr>
      <td><strong>/11</strong></td>
      <td>255.224.0.0</td>
      <td>0.31.255.255</td>
      <td>2,097,152</td>
      <td>2,097,150</td>
      <td>32 (Octet 2)</td>
      <td>Enterprise WAN regional aggregation blocks</td>
    </tr>
    <tr>
      <td><strong>/12</strong></td>
      <td>255.240.0.0</td>
      <td>0.15.255.255</td>
      <td>1,048,576</td>
      <td>1,048,574</td>
      <td>16 (Octet 2)</td>
      <td>RFC 1918 Private Class B block (172.16.0.0/12)</td>
    </tr>
    <tr>
      <td><strong>/13</strong></td>
      <td>255.248.0.0</td>
      <td>0.7.255.255</td>
      <td>524,288</td>
      <td>524,286</td>
      <td>8 (Octet 2)</td>
      <td>Enterprise data center fabric summarization</td>
    </tr>
    <tr>
      <td><strong>/14</strong></td>
      <td>255.252.0.0</td>
      <td>0.3.255.255</td>
      <td>262,144</td>
      <td>262,142</td>
      <td>4 (Octet 2)</td>
      <td>Enterprise cloud VPC / VNet core summary blocks</td>
    </tr>
    <tr>
      <td><strong>/15</strong></td>
      <td>255.254.0.0</td>
      <td>0.1.255.255</td>
      <td>131,072</td>
      <td>131,070</td>
      <td>2 (Octet 2)</td>
      <td>Large enterprise campus aggregate distribution</td>
    </tr>
    <tr>
      <td><strong>/16</strong></td>
      <td>255.255.0.0</td>
      <td>0.0.255.255</td>
      <td>65,536</td>
      <td>65,534</td>
      <td>1 (Octet 2)</td>
      <td>Class B default network; RFC 1918 (192.168.0.0/16); APIPA (169.254.0.0/16)</td>
    </tr>
    <tr>
      <td><strong>/17</strong></td>
      <td>255.255.128.0</td>
      <td>0.0.127.255</td>
      <td>32,768</td>
      <td>32,766</td>
      <td>128 (Octet 3)</td>
      <td>Campus supernetting; large multi-building Wi-Fi networks</td>
    </tr>
    <tr>
      <td><strong>/18</strong></td>
      <td>255.255.192.0</td>
      <td>0.0.63.255</td>
      <td>16,384</td>
      <td>16,382</td>
      <td>64 (Octet 3)</td>
      <td>Major enterprise headquarters campus LAN summary</td>
    </tr>
    <tr>
      <td><strong>/19</strong></td>
      <td>255.255.224.0</td>
      <td>0.0.31.255</td>
      <td>8,192</td>
      <td>8,190</td>
      <td>32 (Octet 3)</td>
      <td>Enterprise data center server farm subnet</td>
    </tr>
    <tr>
      <td><strong>/20</strong></td>
      <td>255.255.240.0</td>
      <td>0.0.15.255</td>
      <td>4,096</td>
      <td>4,094</td>
      <td>16 (Octet 3)</td>
      <td>Large university campus or stadium guest Wi-Fi subnet</td>
    </tr>
    <tr>
      <td><strong>/21</strong></td>
      <td>255.255.248.0</td>
      <td>0.0.7.255</td>
      <td>2,048</td>
      <td>2,046</td>
      <td>8 (Octet 3)</td>
      <td>Enterprise office building wireless network pool</td>
    </tr>
    <tr>
      <td><strong>/22</strong></td>
      <td>255.255.252.0</td>
      <td>0.0.3.255</td>
      <td>1,024</td>
      <td>1,022</td>
      <td>4 (Octet 3)</td>
      <td>Medium campus building LAN; high-density DHCP pools</td>
    </tr>
    <tr>
      <td><strong>/23</strong></td>
      <td>255.255.254.0</td>
      <td>0.0.1.255</td>
      <td>512</td>
      <td>510</td>
      <td>2 (Octet 3)</td>
      <td>Departmental LAN with &gt; 250 workstations and printers</td>
    </tr>
    <tr>
      <td><strong>/24</strong></td>
      <td>255.255.255.0</td>
      <td>0.0.0.255</td>
      <td>256</td>
      <td>254</td>
      <td>1 (Octet 3)</td>
      <td>Class C default; standard enterprise user VLAN; standard branch LAN</td>
    </tr>
    <tr>
      <td><strong>/25</strong></td>
      <td>255.255.255.128</td>
      <td>0.0.0.127</td>
      <td>128</td>
      <td>126</td>
      <td>128 (Octet 4)</td>
      <td>Subnetted branch office LAN; medium server VLAN</td>
    </tr>
    <tr>
      <td><strong>/26</strong></td>
      <td>255.255.255.192</td>
      <td>0.0.0.63</td>
      <td>64</td>
      <td>62</td>
      <td>64 (Octet 4)</td>
      <td>Small branch office; executive network tier; DMZ public server subnet</td>
    </tr>
    <tr>
      <td><strong>/27</strong></td>
      <td>255.255.255.224</td>
      <td>0.0.0.31</td>
      <td>32</td>
      <td>30</td>
      <td>32 (Octet 4)</td>
      <td>Building facility controllers; IP camera security subnets; small departments</td>
    </tr>
    <tr>
      <td><strong>/28</strong></td>
      <td>255.255.255.240</td>
      <td>0.0.0.15</td>
      <td>16</td>
      <td>14</td>
      <td>16 (Octet 4)</td>
      <td>Dedicated network management SVI subnet; small DMZ server cluster</td>
    </tr>
    <tr>
      <td><strong>/29</strong></td>
      <td>255.255.255.248</td>
      <td>0.0.0.7</td>
      <td>8</td>
      <td>6</td>
      <td>8 (Octet 4)</td>
      <td>Multi-device ISP WAN handoff; HA firewall cluster interconnects</td>
    </tr>
    <tr>
      <td><strong>/30</strong></td>
      <td>255.255.255.252</td>
      <td>0.0.0.3</td>
      <td>4</td>
      <td>2</td>
      <td>4 (Octet 4)</td>
      <td>Traditional Point-to-Point routed links between routers (Legacy standard)</td>
    </tr>
    <tr>
      <td><strong>/31</strong></td>
      <td>255.255.255.254</td>
      <td>0.0.0.1</td>
      <td>2</td>
      <td>2 (RFC 3021)</td>
      <td>2 (Octet 4)</td>
      <td>Modern Point-to-Point routed links (RFC 3021: no dedicated network/broadcast)</td>
    </tr>
    <tr>
      <td><strong>/32</strong></td>
      <td>255.255.255.255</td>
      <td>0.0.0.0</td>
      <td>1</td>
      <td>1 (Host Route)</td>
      <td>1 (Octet 4)</td>
      <td>Loopback interfaces (Router IDs, BGP peering, crypto endpoints), Host routes</td>
    </tr>
  </tbody>
</table>
`;
