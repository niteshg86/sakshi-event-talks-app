import { execSync } from 'child_process';
import { readFileSync, writeFileSync } = 'fs';
import path from 'path';

// 1. Generate scheduled talks JSON
let scheduledTalksJson;
try {
  scheduledTalksJson = execSync(`node ${path.join(process.cwd(), 'generate-schedule.js')}`, { encoding: 'utf8' });
  console.log('Schedule generated successfully.');
} catch (error) {
  console.error('Error generating schedule:', error.message);
  process.exit(1);
}

// 2. Read template files
const templateHtml = readFileSync(path.join(process.cwd(), 'template.html'), 'utf8');
const styleCss = readFileSync(path.join(process.cwd(), 'style.css'), 'utf8');
const scriptJs = readFileSync(path.join(process.cwd(), 'script.js'), 'utf8');

// 3. Inject content into template
let finalHtml = templateHtml.replace(
  '<style id="injected-css"></style>',
  `<style id="injected-css">${styleCss}</style>`
);

// Inject scheduledTalks data and then the script.js content
finalHtml = finalHtml.replace(
  '<script id="injected-javascript"></script>',
  `<script>
    window.scheduledTalks = ${scheduledTalksJson};
  </script>
  <script id="injected-javascript">${scriptJs}</script>`
);

// 4. Write final index.html
const outputPath = path.join(process.cwd(), 'index.html');
writeFileSync(outputPath, finalHtml, 'utf8');
console.log(`Successfully built ${outputPath}`);
