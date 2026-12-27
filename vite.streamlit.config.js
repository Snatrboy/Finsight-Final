import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins:[react()],
  // Replace Node-style environment expressions when bundling for the browser.
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
    'process.env': JSON.stringify({NODE_ENV: 'production'}),
  },
  build:{
    outDir:'streamlit_build',emptyOutDir:true,cssCodeSplit:false,
    assetsInlineLimit:1000000,
    lib:{entry:'src/streamlit-entry.jsx',name:'FinSightComponent',formats:['es'],fileName:()=> 'finsight.js'},
    rollupOptions:{output:{assetFileNames:()=> 'finsight.css'}}
  }
});
