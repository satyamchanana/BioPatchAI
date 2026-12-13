import fs from 'fs';
import path from 'path';
import { marked } from 'marked';
import { execSync } from 'child_process';

const projectRoot = 'c:\\Users\\Saty\\Downloads\\BioPatchAI';
const mdPath = path.join(projectRoot, 'PROJECT_REPORT.md');
const htmlPath = path.join(projectRoot, 'report_print.html');
const pdfPath = path.join(projectRoot, 'Skin_Cancer_Detection_System_Report.pdf');
const artifactPdfPath = 'C:\\Users\\Saty\\.gemini\\antigravity\\brain\\c5e24994-714a-402f-b756-5713da20b4a3\\Skin_Cancer_Detection_System_Report.pdf';

const markdownContent = fs.readFileSync(mdPath, 'utf-8');
const bodyHtml = marked.parse(markdownContent);

const completeHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Skin Cancer Detection System — Project Report</title>
  <style>
    @page {
      size: A4;
      margin: 20mm 18mm 20mm 18mm;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      font-size: 11pt;
      line-height: 1.6;
      color: #23231a;
      background: #ffffff;
      margin: 0;
      padding: 0;
    }
    h1, h2, h3, h4, h5, h6 {
      color: #1a1a14;
      font-family: "Georgia", "Times New Roman", serif;
      page-break-after: avoid;
    }
    h1 {
      font-size: 20pt;
      border-bottom: 2px solid #846a6a;
      padding-bottom: 6px;
      margin-top: 24pt;
      margin-bottom: 12pt;
    }
    h2 {
      font-size: 15pt;
      color: #574444;
      border-bottom: 1px solid #d5d0d0;
      padding-bottom: 4px;
      margin-top: 18pt;
      margin-bottom: 10pt;
    }
    h3 {
      font-size: 12pt;
      margin-top: 14pt;
      margin-bottom: 6pt;
    }
    p, li {
      text-align: justify;
      margin-bottom: 6pt;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 12pt 0;
      font-size: 9.5pt;
      page-break-inside: avoid;
    }
    th, td {
      border: 1px solid #c8c2c2;
      padding: 6pt 8pt;
      text-align: left;
    }
    th {
      background-color: #f0ebeb;
      color: #23231a;
      font-weight: 600;
    }
    tr:nth-child(even) {
      background-color: #faf8f8;
    }
    pre, code {
      font-family: "Courier New", Consolas, monospace;
      font-size: 9pt;
      background: #f4f1f1;
      border-radius: 3px;
    }
    code {
      padding: 2px 4px;
      color: #574444;
    }
    pre {
      padding: 10pt;
      border: 1px solid #d5d0d0;
      overflow-x: auto;
      page-break-inside: avoid;
      white-space: pre-wrap;
    }
    blockquote {
      border-left: 4px solid #846a6a;
      background: #fbf9f9;
      padding: 8pt 14pt;
      margin: 10pt 0;
      font-style: italic;
      color: #38382e;
    }
    hr {
      border: 0;
      border-top: 1px solid #d5d0d0;
      margin: 18pt 0;
    }
  </style>
</head>
<body>
  ${bodyHtml}
</body>
</html>`;

fs.writeFileSync(htmlPath, completeHtml, 'utf-8');
console.log('HTML generated successfully at:', htmlPath);

// Execute Edge headless to print to PDF
const edgeBinary = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const command = `"${edgeBinary}" --headless --disable-gpu --run-all-compositor-stages-before-draw --no-pdf-header-footer --print-to-pdf="${pdfPath}" "${htmlPath}"`;

console.log('Running Edge headless print-to-pdf...');
execSync(command);

if (fs.existsSync(pdfPath)) {
  const stats = fs.statSync(pdfPath);
  console.log(`PDF successfully created: ${pdfPath} (${(stats.size / 1024).toFixed(1)} KB)`);
  fs.copyFileSync(pdfPath, artifactPdfPath);
  console.log(`PDF copied to artifact directory: ${artifactPdfPath}`);
} else {
  console.error('PDF file was not created.');
}
