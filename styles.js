// styles.js - Professional Document Styles for HTML-to-PDF Rendering
module.exports = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Merriweather:ital,wght@0,300;0,400;0,700;1,300;1,400&display=swap');

  @page {
    size: letter;
    margin: 20mm 15mm 20mm 15mm;
    @bottom-right {
      content: counter(page);
      font-family: 'Inter', sans-serif;
      font-size: 8pt;
      color: #64748b;
    }
    @bottom-left {
      content: "CCNA (200-301) Master Curriculum & Practical Reference Guide";
      font-family: 'Inter', sans-serif;
      font-size: 8pt;
      color: #64748b;
    }
  }

  @page:first {
    margin: 0;
    @bottom-right { content: normal; }
    @bottom-left { content: normal; }
  }

  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    font-size: 9.5pt;
    line-height: 1.55;
    color: #1e293b;
    background-color: #ffffff;
    margin: 0;
    padding: 0;
  }

  /* Cover Page */
  .cover-page {
    page-break-after: always;
    height: 100vh;
    min-height: 1000px;
    background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0369a1 100%);
    color: #ffffff;
    padding: 60px 50px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .cover-badge {
    display: inline-block;
    background: rgba(255, 255, 255, 0.15);
    border: 1px solid rgba(255, 255, 255, 0.3);
    padding: 6px 16px;
    border-radius: 20px;
    font-size: 10pt;
    font-weight: 600;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #38bdf8;
    margin-bottom: 25px;
  }

  .cover-title {
    font-size: 32pt;
    font-weight: 800;
    line-height: 1.15;
    margin: 0 0 15px 0;
    color: #ffffff;
    letter-spacing: -0.5px;
  }

  .cover-subtitle {
    font-size: 15pt;
    font-weight: 400;
    color: #cbd5e1;
    margin: 0 0 30px 0;
    line-height: 1.4;
  }

  .cover-meta {
    border-top: 1px solid rgba(255, 255, 255, 0.2);
    padding-top: 25px;
    margin-top: 40px;
  }

  .cover-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-top: 20px;
  }

  .cover-stat-box {
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 8px;
    padding: 15px 20px;
  }

  .cover-stat-title {
    font-size: 9pt;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #94a3b8;
    margin-bottom: 5px;
  }

  .cover-stat-val {
    font-size: 13pt;
    font-weight: 700;
    color: #38bdf8;
  }

  /* Document Body Typography */
  .doc-container {
    padding: 20px 25px;
  }

  h1.module-header {
    font-size: 20pt;
    font-weight: 800;
    color: #0f172a;
    border-bottom: 3px solid #0284c7;
    padding-bottom: 8px;
    margin-top: 40px;
    margin-bottom: 20px;
    page-break-before: always;
    letter-spacing: -0.5px;
  }

  .first-module {
    page-break-before: auto !important;
  }

  h2.section-header {
    font-size: 14pt;
    font-weight: 700;
    color: #0369a1;
    border-bottom: 1.5px solid #e2e8f0;
    padding-bottom: 5px;
    margin-top: 28px;
    margin-bottom: 12px;
    page-break-after: avoid;
  }

  h3.subsection-header {
    font-size: 11pt;
    font-weight: 600;
    color: #1e293b;
    margin-top: 18px;
    margin-bottom: 8px;
    page-break-after: avoid;
  }

  h4.subsubsection-header {
    font-size: 10pt;
    font-weight: 600;
    color: #334155;
    margin-top: 14px;
    margin-bottom: 6px;
    page-break-after: avoid;
  }

  p {
    margin-top: 0;
    margin-bottom: 10px;
    text-align: justify;
  }

  ul, ol {
    margin-top: 0;
    margin-bottom: 12px;
    padding-left: 22px;
  }

  li {
    margin-bottom: 5px;
  }

  /* Callout Boxes */
  .callout {
    border-radius: 6px;
    padding: 12px 16px;
    margin: 14px 0;
    page-break-inside: avoid;
    font-size: 9pt;
  }

  .callout-analogy {
    background-color: #f0fdf4;
    border-left: 4px solid #16a34a;
    color: #14532d;
  }

  .callout-analogy .callout-title {
    font-weight: 700;
    color: #15803d;
    margin-bottom: 6px;
    font-size: 10pt;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .callout-trap {
    background-color: #fef2f2;
    border-left: 4px solid #dc2626;
    color: #7f1d1d;
  }

  .callout-trap .callout-title {
    font-weight: 700;
    color: #b91c1c;
    margin-bottom: 6px;
    font-size: 10pt;
  }

  .callout-tip {
    background-color: #f0f9ff;
    border-left: 4px solid #0284c7;
    color: #0c4a6e;
  }

  .callout-tip .callout-title {
    font-weight: 700;
    color: #0369a1;
    margin-bottom: 6px;
    font-size: 10pt;
  }

  /* Code & CLI Blocks */
  pre {
    background-color: #0f172a;
    color: #f8fafc;
    font-family: 'JetBrains Mono', Consolas, Monaco, monospace;
    font-size: 8pt;
    line-height: 1.45;
    padding: 12px 14px;
    border-radius: 6px;
    overflow-x: auto;
    margin: 12px 0;
    page-break-inside: avoid;
    border: 1px solid #334155;
  }

  code {
    font-family: 'JetBrains Mono', Consolas, Monaco, monospace;
    font-size: 8.5pt;
    background-color: #f1f5f9;
    color: #0f172a;
    padding: 2px 5px;
    border-radius: 4px;
    border: 1px solid #e2e8f0;
  }

  pre code {
    background-color: transparent;
    color: inherit;
    padding: 0;
    border: none;
    font-size: 8pt;
  }

  .cli-prompt {
    color: #38bdf8;
    font-weight: 600;
  }

  .cli-comment {
    color: #94a3b8;
    font-style: italic;
  }

  .cli-cmd {
    color: #fde047;
    font-weight: 600;
  }

  .cli-highlight {
    color: #4ade80;
    font-weight: 600;
  }

  .cli-output {
    color: #cbd5e1;
  }

  /* Tables */
  table {
    width: 100%;
    border-collapse: collapse;
    margin: 14px 0;
    font-size: 8.5pt;
    page-break-inside: avoid;
  }

  th {
    background-color: #0f172a;
    color: #ffffff;
    font-weight: 600;
    text-align: left;
    padding: 7px 10px;
    border: 1px solid #334155;
  }

  td {
    padding: 6px 10px;
    border: 1px solid #cbd5e1;
    vertical-align: top;
  }

  tr:nth-child(even) td {
    background-color: #f8fafc;
  }

  /* Diagram Box */
  .diagram-box {
    background-color: #1e293b;
    color: #38bdf8;
    font-family: 'JetBrains Mono', Consolas, monospace;
    font-size: 7.5pt;
    line-height: 1.3;
    padding: 12px;
    border-radius: 6px;
    margin: 14px 0;
    white-space: pre;
    overflow-x: auto;
    page-break-inside: avoid;
    border: 1px solid #475569;
  }

  /* Review Questions */
  .question-box {
    background-color: #f8fafc;
    border: 1px solid #cbd5e1;
    border-left: 4px solid #6366f1;
    border-radius: 6px;
    padding: 12px 16px;
    margin: 14px 0;
    page-break-inside: avoid;
  }

  .question-title {
    font-weight: 700;
    color: #312e81;
    font-size: 9.5pt;
    margin-bottom: 8px;
  }

  .question-options {
    margin: 8px 0;
    padding-left: 18px;
  }

  .answer-box {
    background-color: #eff6ff;
    border: 1px dashed #3b82f6;
    padding: 8px 12px;
    margin-top: 10px;
    border-radius: 4px;
    font-size: 8.5pt;
  }

  .answer-badge {
    font-weight: 700;
    color: #1d4ed8;
  }

  .page-break {
    page-break-after: always;
  }
`;
