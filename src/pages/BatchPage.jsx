import React,{useRef,useState} from 'react';
import tree from '../data/page_batch.json';
import { RenderTree } from '../components/RenderTree.jsx';
import { aspectKeys,aspectNames,sourceLabels,fmtInt,inferenceRegistry,downloadCsv } from '../data/research.js';
import { parseCsv } from '../utils/csv.js';
import { predictBatch } from '../services/api.js';
import {useApiModels} from '../hooks/useApiModels.js';
import {useStreamlitBridge} from '../streamlit/BridgeContext.jsx';

function matrixStats(gold,pred,aspectIndex){
  const cm=Array.from({length:4},()=>[0,0,0,0]);
  for(let i=0;i<gold.length;i++)cm[Number(gold[i][aspectIndex])][pred[i].aspects[aspectIndex].class_id]+=1;
  const total=gold.length,correct=cm.reduce((s,r,i)=>s+r[i],0);
  const f1=Array.from({length:4},(_,c)=>{
    const tp=cm[c][c];const fp=cm.reduce((sum,row,i)=>sum+(i===c?0:row[c]),0);
    const fn=cm[c].reduce((sum,n,i)=>sum+(i===c?0:n),0);
    return (2*tp+fp+fn)?2*tp/(2*tp+fp+fn):0;
  }).reduce((a,b)=>a+b,0)/4;
  return {cm,accuracy:total?correct/total:0,macroF1:f1};
}

export function BatchPage({ active, notify }) {
  const input=useRef(null);
  const [phase,setPhase]=useState('B');
  const [model,setModel]=useState('');
  const [data,setData]=useState(null);
  const [error,setError]=useState('');
  const [dragging,setDragging]=useState(false);
  const [column,setColumn]=useState('');
  const [running,setRunning]=useState(false);
  const [results,setResults]=useState(null);
  const [evalAspect,setEvalAspect]=useState(0);
  const serial=useRef(0);
  const bridge=useStreamlitBridge();
  const available=useApiModels(active);
  const models=inferenceRegistry.filter(m=>m.phase===phase&&(available.ids===null||available.ids.has(m.id)));
  const preferred=models.find(m=>m.family==='lr'&&m.mode==='tanpa')||models.find(m=>m.family==='lr')||models[0];
  const selected=models.some(m=>m.id===model)?model:preferred?.id;
  function invalidate(){serial.current+=1;setResults(null);setError('');setRunning(false)}
  async function loadFile(file){
    if(!file)return;
    invalidate();setData(null);
    try {
      if(!file.name.toLowerCase().endsWith('.csv')) throw Error('Gunakan file berformat CSV.');
      if(file.size>5_000_000)throw Error('Ukuran file melebihi 5 MB.');
      const rows=parseCsv(await file.text());
      if(rows.length<2)throw Error('CSV harus memiliki header dan minimal satu baris data.');
      if(rows.length>501)throw Error('Maksimum 500 baris data.');
      if(rows.some(r=>r.length!==rows[0].length))throw Error('Jumlah kolom tidak konsisten pada setiap baris.');
      const cols=rows[0].map(x=>x.trim());
      if(new Set(cols).size!==cols.length)throw Error('Header kolom duplikat tidak didukung.');
      const gold=aspectKeys.filter(k=>cols.includes(k));
      if(gold.length!==0&&gold.length!==6)throw Error('Semua enam kolom gold diperlukan untuk evaluasi.');
      if(gold.length===6&&rows.slice(1).some(r=>gold.some(k=>!['0','1','2','3'].includes(r[cols.indexOf(k)].trim()))))throw Error('Gold label harus bernilai 0, 1, 2, atau 3.');
      const candidates=cols.filter(c=>!aspectKeys.includes(c));
      if(!candidates.length)throw Error('Tidak ada kolom teks yang bisa dipilih.');
      setData({cols,rows,filename:file.name,gold:gold.length===6,candidates});
      setColumn(candidates.includes('ulasan')?'ulasan':candidates[0]);
      notify(`CSV berhasil diperiksa: ${rows.length-1} ulasan.`);
    }catch(e){setError(e.message);notify(e.message)}
  }
  async function handleSubmit(){
    if(running)return;
    if(!data){notify('Pilih CSV yang valid terlebih dahulu.');return}
    if(available.status!=='ready'||!selected||(bridge&&!available.accessConfigured)){notify(available.error||'Daftar model backend belum siap.');return}
    if(data.rows.length-1>available.maxBatch){notify(`Server ini membatasi batch hingga ${available.maxBatch} ulasan.`);return}
    const i=data.cols.indexOf(column);
    const texts=data.rows.slice(1).map(r=>r[i]||'');
    if(i<0||texts.some(t=>!t.trim()||t.length>5000)){
      notify('Kolom ulasan berisi teks kosong atau lebih dari 5.000 karakter.');return;
    }
    const requestId=++serial.current;
    setRunning(true);setResults(null);setError('');
    try{
      const response=await (bridge?bridge.predictBatch(selected,texts):predictBatch(selected,texts));
      if(serial.current!==requestId)return;
      if(response.results.length!==texts.length)throw Error('Jumlah hasil prediksi tidak sesuai dengan CSV.');
      setResults(response.results);notify(`${response.count} ulasan berhasil diprediksi.`);
    }catch(e){if(serial.current===requestId){setError(e.message);notify(e.message)}}
    finally{if(serial.current===requestId)setRunning(false)}
  }
  const resultRows=results&&data?[...data.rows.slice(1).map((row,i)=>[
    ...row,
    ...results[i].aspects.map(a=>a.sentiment),
    ...results[i].aspects.map(a=>a.confidence),
  ])]:[];
  const resultHeader=data?[...data.cols,...aspectKeys.map(k=>`pred_${k}`),...aspectKeys.map(k=>`prob_${k}`)]:[];
  function exportResults(){if(resultRows.length)downloadCsv('finsight_predictions.csv',[resultHeader,...resultRows])}
  let statistics=null;
  if(data?.gold&&results){
    const gold=data.rows.slice(1).map(r=>aspectKeys.map(k=>r[data.cols.indexOf(k)]));
    statistics=matrixStats(gold,results,evalAspect);
  }
  const attrs={
    batch:{hidden:!active},
    stepMap:{className:`flow-step ${data?'active':''}`},
    stepAnalyze:{className:`flow-step ${results?'active':''}`},
    stepExport:{className:`flow-step ${results?'active':''}`},
    uploadZone:{className:`upload-zone ${dragging?'drag':''}`,onDragOver:e=>{e.preventDefault();setDragging(true)},onDragLeave:()=>setDragging(false),onDrop:e=>{e.preventDefault();setDragging(false);loadFile(e.dataTransfer.files?.[0])}},
    browseCsv:{disabled:running,onClick:()=>input.current?.click()},
    batchFile:{ref:input,disabled:running,onChange:e=>loadFile(e.target.files?.[0])},
    downloadCsvSample:{onClick:()=>downloadCsv('finsight_contoh.csv',[['ulasan'],['Transfer gagal'],['Login mudah']])},
    downloadGoldSample:{onClick:()=>downloadCsv('finsight_contoh_gold.csv',[['ulasan',...aspectKeys],['Saldo hilang dan transfer gagal',0,1,1,0,0,0],['Login mudah dan cepat',0,0,0,0,3,0]])},
    batchPhase:{value:phase,disabled:running,onChange:e=>{invalidate();setPhase(e.target.value);setModel('')}},
    batchModel:{value:selected,disabled:running,onChange:e=>{invalidate();setModel(e.target.value)}},
    batchTextColumn:{value:column,disabled:!data||running,onChange:e=>{invalidate();setColumn(e.target.value)}},
    batchSubmit:{disabled:running||available.status!=='ready'||!selected||(Boolean(bridge)&&!available.accessConfigured),onClick:handleSubmit},
    batchPreview:{className:data?'table-wrap':'result-empty'},
  };
  const slots={
    batchModel:models.length?models.map(m=><option value={m.id} key={m.id}>{m.name} · {m.mode}</option>):<option value="">{available.status==='loading'?'Memeriksa model backend…':'Model belum tersedia pada backend'}</option>,
    batchTextColumn:data?data.candidates.map(c=><option value={c} key={c}>{c}</option>):<option value="">Unggah file terlebih dahulu</option>,
    batchCount:data?fmtInt(data.rows.length-1):'—',
    batchCols:data?String(data.cols.length).padStart(2,'0'):'—',
    batchGold:data?(data.gold?'Ya':'Tidak'):'—',
    batchFilename:data?.filename||'Belum ada file',
    batchStatus:error||available.error|| (running?'Memproses model. Jangan tutup halaman sampai permintaan selesai.':results?`${results.length} ulasan sudah diproses oleh model ABSA. Unduh hasil di panel pratinjau.`:data?`File valid untuk pratinjau: ${data.rows.length-1} baris.`:'Belum ada file yang dipilih.'),
    batchPreview:data?<>
      {results&&<div className="fs-batch-actions"><span>Hasil prediksi · {fmtInt(results.length)} ulasan</span><button className="button-primary orange" onClick={exportResults}>Unduh hasil CSV</button></div>}
      <table className="data-table"><thead><tr>{(results?resultHeader:data.cols).map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>{(results?resultRows:data.rows.slice(1)).slice(0,8).map((r,i)=><tr key={i}>{r.map((v,j)=><td key={j}>{String(v).length>140?String(v).slice(0,140)+'…':String(v)}</td>)}</tr>)}</tbody></table>
      {running&&<p className="fs-caption">Sedang menjalankan inferensi; model bisa perlu diunduh terlebih dahulu.</p>}
      {statistics&&<section className="fs-batch-eval">
        <div className="fs-status-caption"><strong>Evaluasi batch berlabel</strong><span>CSV yang baru diproses</span></div>
        <label htmlFor="batchEvalAspect">Aspek evaluasi</label>
        <select id="batchEvalAspect" value={evalAspect} onChange={e=>setEvalAspect(Number(e.target.value))}>{aspectNames.map((x,i)=><option value={i} key={i}>{x}</option>)}</select>
        <p>Akurasi: {(statistics.accuracy*100).toFixed(1)}% · Macro F1: {statistics.macroF1.toFixed(3)}</p>
        <div className="fs-matrix"><div/><>{sourceLabels.map(s=><b key={s}>{s}</b>)}</>{statistics.cm.map((row,i)=><React.Fragment key={i}><b>{sourceLabels[i]}</b>{row.map((v,j)=><span key={j} className={i===j?'correct':''}>{v}</span>)}</React.Fragment>)}</div>
        <p className="fs-disclaimer">Baris = gold label, kolom = prediksi. Ini evaluasi batch yang diunggah, bukan hasil Test ID/OOD penelitian.</p>
      </section>}
    </>:<><div className="empty-icon"><svg className="icon large"><use href="#ic-file"/></svg></div><strong>{error?'File tidak valid':'Belum ada pratinjau'}</strong><p>{error||'Unggah file CSV untuk menampilkan contoh data di sini.'}</p></>
  };
  return <RenderTree tree={tree} slots={slots} attributes={attrs}/>;
}
