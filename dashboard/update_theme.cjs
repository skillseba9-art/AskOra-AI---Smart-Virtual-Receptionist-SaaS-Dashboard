const fs = require('fs');
const path = require('path');

const appJsxPath = path.join(__dirname, 'src', 'App.jsx');
const indexCssPath = path.join(__dirname, 'src', 'index.css');

let appJsx = fs.readFileSync(appJsxPath, 'utf8');

// App.jsx replacements
appJsx = appJsx.replace(
  /backgroundImage: 'radial-gradient\(.*?\)',/g,
  "backgroundColor: 'var(--bg-primary)',"
);
appJsx = appJsx.replace(
  /boxShadow: '0 20px 40px -15px rgba\(0,0,0,0\.8\)'/g,
  "boxShadow: 'var(--shadow-premium)'"
);
appJsx = appJsx.replace(
  /background: '#6366f1'/g,
  "background: 'var(--color-primary)'"
);
appJsx = appJsx.replace(
  /boxShadow: '0 0 20px rgba\(99, 102, 241, 0\.4\)'/g,
  ""
);
appJsx = appJsx.replace(
  /background: 'linear-gradient\(135deg, #818cf8 0%, #c084fc 100%\)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'/g,
  "color: 'var(--text-primary)'"
);
appJsx = appJsx.replace(
  /style={{ background: 'rgba\(17, 24, 39, 0\.9\)' }}/g,
  "style={{ background: 'var(--card-bg)', color: 'var(--text-primary)' }}"
);
appJsx = appJsx.replace(
  /background: 'rgba\(255,255,255,0\.03\)'/g,
  "background: 'rgba(0,0,0,0.02)'"
);
appJsx = appJsx.replace(
  /background: 'linear-gradient\(135deg, #6366f1 0%, #a855f7 100%\)'/g,
  "background: 'var(--color-primary)', color: '#fff'"
);
appJsx = appJsx.replace(
  /background: 'linear-gradient\(135deg, rgba\(99,102,241,0\.12\) 0%, rgba\(168,85,247,0\.08\) 100%\)'/g,
  "background: 'rgba(13, 148, 136, 0.05)'"
);
appJsx = appJsx.replace(
  /border: '1px solid rgba\(99,102,241,0\.25\)'/g,
  "border: '1px solid rgba(13, 148, 136, 0.2)'"
);
appJsx = appJsx.replace(
  /background: callStatus === 'active' \? 'rgba\(239,68,68,0\.2\)' : 'rgba\(99,102,241,0\.15\)'/g,
  "background: callStatus === 'active' ? 'rgba(239,68,68,0.2)' : 'rgba(13,148,136,0.15)'"
);
appJsx = appJsx.replace(
  /border: `2px solid \$\{callStatus === 'active' \? '#ef4444' : '#6366f1'\}`/g,
  "border: `2px solid ${callStatus === 'active' ? '#ef4444' : '#0d9488'}`"
);
appJsx = appJsx.replace(
  /stroke="#818cf8"/g,
  'stroke="var(--color-primary)"'
);
appJsx = appJsx.replace(
  /color: '#818cf8'/g,
  "color: 'var(--color-primary)'"
);
appJsx = appJsx.replace(
  /background: 'rgba\(0,0,0,0\.2\)'/g,
  "background: 'rgba(0,0,0,0.02)'"
);
appJsx = appJsx.replace(
  /stroke="#6366f1"/g,
  'stroke="var(--color-primary)"'
);

fs.writeFileSync(appJsxPath, appJsx);

let indexCss = fs.readFileSync(indexCssPath, 'utf8');

// index.css replacements for light theme
const newRoot = `:root {
  --bg-primary: #f8fafc;
  --bg-secondary: #ffffff;
  --card-bg: #ffffff;
  --card-border: #e2e8f0;
  --text-primary: #0f172a;
  --text-secondary: #475569;
  --color-primary: #0d9488;
  --color-primary-glow: rgba(13, 148, 136, 0.15);
  --color-success: #10b981;
  --color-success-glow: rgba(16, 185, 129, 0.15);
  --color-warning: #f59e0b;
  --color-danger: #ef4444;
  --font-sans: 'Outfit', sans-serif;
  --shadow-premium: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05);
  --transition-smooth: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}`;

indexCss = indexCss.replace(/:root\s*\{[\s\S]*?\}/, newRoot);

indexCss = indexCss.replace(
  /background-image:[\s\S]*?background-attachment: fixed;/m,
  ""
);

indexCss = indexCss.replace(
  /background: linear-gradient\(135deg, #818cf8 0%, #c084fc 100%\);\s*-webkit-background-clip: text;\s*-webkit-text-fill-color: transparent;/g,
  "color: var(--color-primary);"
);

indexCss = indexCss.replace(
  /background: linear-gradient\(135deg, var\(--color-primary\) 0%, #4f46e5 100%\);/g,
  "background: var(--color-primary);"
);

indexCss = indexCss.replace(/color: #fff;/g, "color: #ffffff;");
indexCss = indexCss.replace(/background-color: rgba\(255, 255, 255, 0\.03\);/g, "background-color: rgba(0, 0, 0, 0.03);");
indexCss = indexCss.replace(/background: rgba\(255, 255, 255, 0\.05\);/g, "background: rgba(0, 0, 0, 0.05);");
indexCss = indexCss.replace(/background: rgba\(255, 255, 255, 0\.02\);/g, "background: rgba(0, 0, 0, 0.02);");
indexCss = indexCss.replace(/border: 1px solid rgba\(255, 255, 255, 0\.04\);/g, "border: 1px solid rgba(0, 0, 0, 0.04);");
indexCss = indexCss.replace(/border: 1px solid rgba\(255, 255, 255, 0\.03\);/g, "border: 1px solid rgba(0, 0, 0, 0.03);");

indexCss = indexCss.replace(/backdrop-filter: blur\(12px\);/g, "");

indexCss = indexCss.replace(
  /background: rgba\(17, 24, 39, 0\.6\);/g,
  "background: #ffffff;"
);

indexCss = indexCss.replace(
  /background: rgba\(0, 0, 0, 0\.15\);/g,
  "background: rgba(0, 0, 0, 0.02);"
);

indexCss = indexCss.replace(
  /border: 2px dashed rgba\(255, 255, 255, 0\.1\);/g,
  "border: 2px dashed rgba(0, 0, 0, 0.1);"
);

indexCss = indexCss.replace(
  /background: linear-gradient\(180deg, var\(--color-primary\) 0%, rgba\(99, 102, 241, 0\.2\) 100%\);/g,
  "background: var(--color-primary);"
);

indexCss = indexCss.replace(
  /background: linear-gradient\(180deg, var\(--color-success\) 0%, rgba\(16, 185, 129, 0\.2\) 100%\);/g,
  "background: var(--color-success);"
);

indexCss = indexCss.replace(/color: var\(--text-primary\);\s*font-family/g, "color: var(--text-primary);\n  font-family");

fs.writeFileSync(indexCssPath, indexCss);
console.log('Update complete');
