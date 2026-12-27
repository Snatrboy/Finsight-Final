import modelRegistry from './modelRegistry.json';
import inferenceRegistry from './inferenceRegistry.json';
import rawDistributions from './rawDistributions.json';
import datasetAppCounts from './datasetAppCounts.json';
import historicalComparisons from './historicalComparisons.json';
import researchRuns from './researchRuns.json';
import classificationReports from './classificationReports.json';
import combinedReports from './combinedReports.json';
import researchManifest from './researchManifest.json';
export {modelRegistry,inferenceRegistry,rawDistributions,datasetAppCounts,historicalComparisons,researchRuns,classificationReports,combinedReports,researchManifest};
export const aspectKeys=['a_keamanan','a_dana','a_transaksi','a_blokir','a_akses','a_biaya'];
export const aspectNames=['Keamanan dan Penipuan','Dana dan Saldo','Transaksi','Verifikasi dan Pemblokiran','Akses dan Login','Biaya dan Limit'];
export const sourceLabels=['Tidak dibahas','Negatif','Netral','Positif'];
export const appData=datasetAppCounts.map(([name,count,group])=>({name,count,group}));
const sumBySource=(sourceIndex)=>rawDistributions.reduce((out,app)=>{app[sourceIndex].forEach((labels,i)=>labels.forEach((count,c)=>{out[i][c]+=count}));return out},Array.from({length:6},()=>[0,0,0,0]));
const modelCounts=sumBySource(2),manualCounts=sumBySource(1);
export const fmtInt=n=>Number(n).toLocaleString('id-ID');
const countSummary=(matrix,source)=>{const totals=[0,1,2,3].map(c=>matrix.reduce((s,row)=>s+row[c],0));return {not:totals[0],neg:totals[1],neu:totals[2],pos:totals[3],description:`${source} · ${fmtInt(totals.slice(1).reduce((a,b)=>a+b,0))} label aspek bersentimen; kelas tidak dibahas dikecualikan.`}};
export const sentiment={model:countSummary(modelCounts,'Prediksi model'),manual:countSummary(manualCounts,'Anotasi manusia')};
export const aspects=[
 {name:'Akses & Login',key:'akses',mentioned:sumBySource(2)[4].slice(1).reduce((a,b)=>a+b,0)+sumBySource(1)[4].slice(1).reduce((a,b)=>a+b,0)},
 {name:'Transaksi',key:'transaksi',mentioned:sumBySource(2)[2].slice(1).reduce((a,b)=>a+b,0)+sumBySource(1)[2].slice(1).reduce((a,b)=>a+b,0)},
 {name:'Dana & Saldo',key:'dana',mentioned:sumBySource(2)[1].slice(1).reduce((a,b)=>a+b,0)+sumBySource(1)[1].slice(1).reduce((a,b)=>a+b,0)},
 {name:'Verifikasi & Blokir',key:'blokir',mentioned:sumBySource(2)[3].slice(1).reduce((a,b)=>a+b,0)+sumBySource(1)[3].slice(1).reduce((a,b)=>a+b,0)},
 {name:'Biaya & Limit',key:'biaya',mentioned:sumBySource(2)[5].slice(1).reduce((a,b)=>a+b,0)+sumBySource(1)[5].slice(1).reduce((a,b)=>a+b,0)},
 {name:'Keamanan',key:'keamanan',mentioned:sumBySource(2)[0].slice(1).reduce((a,b)=>a+b,0)+sumBySource(1)[0].slice(1).reduce((a,b)=>a+b,0)}
];
export const topModels={ood:modelRegistry.map(m=>({...m,stats:m.oodMetrics})).sort((a,b)=>b.stats.F1_pasangan-a.stats.F1_pasangan).slice(0,5),id:modelRegistry.map(m=>({...m,stats:m.idMetrics})).sort((a,b)=>b.stats.F1_pasangan-a.stats.F1_pasangan).slice(0,5)};
export const fmtPct=n=>(Number(n)*100).toLocaleString('id-ID',{minimumFractionDigits:1,maximumFractionDigits:1})+'%';
export const fmtScore=n=>Number(n).toLocaleString('id-ID',{minimumFractionDigits:3,maximumFractionDigits:3});
export const downloadCsv=(name,rows)=>{const csv='\uFEFF'+rows.map(row=>row.map(v=>{const s=String(v??'');return /[",\n\r]/.test(s)?'"'+s.replaceAll('"','""')+'"':s}).join(',')).join('\r\n');const blob=new Blob([csv],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
