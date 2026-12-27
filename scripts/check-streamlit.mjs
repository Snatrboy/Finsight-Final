import fs from 'node:fs';
const files=['src/streamlit-entry.jsx','src/streamlit/BridgeContext.jsx','src/pages/PredictionPage.jsx','src/pages/BatchPage.jsx','streamlit_app.py','finsight_server.py','src/styles/streamlit.css'];
for(const f of files) {if(!fs.existsSync(f))throw Error(`Missing: ${f}`)}
const entry=fs.readFileSync(files[0],'utf8');
for(const token of ['createRoot','setTriggerValue','predictReview','predictBatch','components'])if(!entry.includes(token))throw Error(`Bridge missing: ${token}`);
const py=fs.readFileSync('streamlit_app.py','utf8');
for(const token of ['st.components.v2.component','on_action_change','st.rerun()','isolate_styles=True'])if(!py.includes(token))throw Error(`Python bridge missing: ${token}`);
console.log('Streamlit bridge source checks passed. Note: runtime build and cloud deployment not tested here.');

// React's browser bundle must not depend on an undefined Node.js process global.
const bootstrap=fs.readFileSync('streamlit_app.py','utf8');
if(!bootstrap.includes('globalThis.process ??=')) throw Error('Browser process shim missing');
const vite=fs.readFileSync('vite.streamlit.config.js','utf8');
if(!vite.includes('process.env.NODE_ENV')) throw Error('Vite process.env define missing');
