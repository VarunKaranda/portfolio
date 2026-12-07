import puppeteer from 'puppeteer';
import { fileURLToPath } from 'url';
import path from 'path';
import { execSync } from 'child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.resolve(__dirname, 'Varun_Karanda_Resume_Optimized.html');
const pdfPath = path.resolve(__dirname, 'Varun_Karanda_Resume_Optimized.pdf');

const htmlUrl = 'file:///' + htmlPath.replace(/\\/g, '/');

console.log('Launching browser...');
const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();

console.log('Loading resume HTML...');
await page.goto(htmlUrl, { waitUntil: 'networkidle0', timeout: 30000 });

// Wait for Google Fonts to load
await new Promise(r => setTimeout(r, 2000));

console.log('Generating PDF...');
await page.pdf({
  path: pdfPath,
  format: 'A4',
  margin: { top: '12mm', right: '15mm', bottom: '12mm', left: '15mm' },
  printBackground: true,
});

await browser.close();
console.log('PDF saved to:', pdfPath);

// Render PDF to PNG using PyMuPDF
console.log('Rendering pages to PNG using python...');
const pythonCmd = `python -c "
import pymupdf
doc = pymupdf.open(r'${pdfPath}')
print('Total pages:', len(doc))
for i, page in enumerate(doc):
    pix = page.get_pixmap(dpi=150)
    out = rf'${__dirname}\\page_' + str(i+1) + '.png'
    pix.save(out)
    print(f'Saved page {i+1} to {out}')
"`;

execSync(pythonCmd, { stdio: 'inherit' });
