import React,{useRef,useState} from 'react';
import tree from '../data/page_prediction.json';
import { RenderTree } from '../components/RenderTree.jsx';
import { inferenceRegistry, aspectNames, sourceLabels, fmtInt } from '../data/research.js';
import { predictReview } from '../services/api.js';
import {useApiModels} from '../hooks/useApiModels.js';
import {useStreamlitBridge} from '../streamlit/BridgeContext.jsx';

const SAMPLE='Saya sudah transfer tapi saldo tidak masuk. Aplikasinya sering error saat login, padahal biasanya lancar.';
export function PredictionPage({ active, notify }) {
  const [phase,setPhase]=useState('B');
  const [selected,setSelected]=useState('');
  const [text,setText]=useState('');
  const [result,setResult]=useState(null);
  const [pending,setPending]=useState(false);
  const [error,setError]=useState('');
  const [accessResult,setAccessResult]=useState(null);
  const [checking,setChecking]=useState(false);
  const serial=useRef(0);
  const bridge=useStreamlitBridge();
  const available=useApiModels(active);
  const models=inferenceRegistry.filter(m=>m.phase===phase&&(available.ids===null||available.ids.has(m.id)));
  const fallback=models.find(m=>m.family==='lr'&&m.mode==='tanpa')||models.find(m=>m.family==='lr')||models[0];
  const current=models.some(m=>m.id===selected)?selected:fallback?.id;
  function invalidate(){serial.current+=1;setResult(null);setError('');setPending(false);setAccessResult(null)}
  async function run(){
    if(!text.trim()){notify('Isi teks ulasan terlebih dahulu.');return}
    if(!current||available.status!=='ready'||(bridge&&!available.accessConfigured)){notify(available.error||'Daftar model backend belum siap.');return}
    if(pending)return;
    const requestId=++serial.current;
    setPending(true);setResult(null);setError('');
    try{
      const data=await (bridge?bridge.predictReview(current,text):predictReview(current,text));
      if(serial.current===requestId){setResult(data.result);notify('Prediksi berhasil diproses oleh model ABSA.');}
    }catch(e){
      if(serial.current===requestId){setError(e.message);notify(e.message)}
    }finally{if(serial.current===requestId)setPending(false)}
  }
  async function checkModel(){
    if(!bridge||!current)return;
    setChecking(true);setAccessResult(null);
    try{const status=await bridge.checkAccess(current);setAccessResult({ok:true,text:status.message||'Artefak model dapat diakses.'})}
    catch(e){setAccessResult({ok:false,text:e.message})}
    finally{setChecking(false)}
  }
  const cards=aspectNames.map((name,i)=><div className="aspect-mini" key={name}><span className="num">{String(i+1).padStart(2,'0')}</span><span>{name}</span></div>);
  const attrs={
    prediction:{hidden:!active},
    livePhase:{value:phase,disabled:pending,onChange:e=>{invalidate();setPhase(e.target.value);setSelected('')}},
    liveModel:{value:current,disabled:pending,onChange:e=>{invalidate();setSelected(e.target.value)}},
    liveText:{value:text,disabled:pending,onChange:e=>{invalidate();setText(e.target.value)}},
    liveSubmit:{disabled:pending||available.status!=='ready'||!current||(Boolean(bridge)&&!available.accessConfigured),onClick:run},
    liveSample:{disabled:pending,onClick:()=>{invalidate();setText(SAMPLE)}},
    liveReset:{disabled:pending,onClick:()=>{invalidate();setText('')}},
    liveStatus:{className:result?'fs-prediction-result':'result-empty', 'aria-live':'polite'},
  };
  const slots={
    liveModel:models.length?models.map(m=><option key={m.id} value={m.id}>{m.name} · {m.mode}</option>):<option value="">{available.status==='loading'?'Memeriksa model backend…':'Model belum tersedia pada backend'}</option>,
    liveCount:`${fmtInt(text.length)} / 5.000`,
    liveAspectCards:cards,
    predictionAspectKey:cards,
    liveStatus:result?<>
      <div className="fs-status-caption"><strong>Hasil prediksi model</strong><span>6 aspek · 4 kelas</span></div>
      {result.aspects.map((a,i)=><div className="fs-aspect-row" key={a.key}>
        <div className="fs-aspect-label"><span className="fs-aspect-num">{String(i+1).padStart(2,'0')}</span><b>{a.name}</b></div>
        <div className="fs-aspect-state"><span className={`fs-class fs-class-${a.class_id}`}>{a.sentiment}</span><strong>{(a.confidence*100).toFixed(1)}%</strong></div>
        <div className="fs-prob-bars" title={sourceLabels.map((label,i)=>`${label}: ${(a.probabilities[i]*100).toFixed(1)}%`).join(' • ')}>
          {a.probabilities.map((p,i)=><span key={i} style={{width:`${p*100}%`}} className={`fs-prob-${i}`}/>)}
        </div>
      </div>)}
      <div className="fs-normalized">Normalisasi: <code>{result.normalized}</code></div>
      <p className="fs-disclaimer">Probabilitas menunjukkan estimasi model, bukan jaminan kebenaran.</p>
    </>:pending?<><div className="fs-loading"/><strong>Memproses ulasan</strong><p>Model sedang dimuat atau melakukan inferensi. Saat pertama kali digunakan, proses dapat lebih lama.</p></>:
      <><div className="empty-icon"><svg className="icon large"><use href={error?'#ic-info':'#ic-chart'}/></svg></div><strong>{error||available.error?'Periksa koneksi model':'Siap menerima ulasan'}</strong><p>{error||available.error||'Masukkan teks dan pilih model untuk menjalankan prediksi.'}</p>{bridge&&<div className="fs-access-tool"><button type="button" className="outline-button" disabled={checking||!current} onClick={checkModel}>{checking?'Memeriksa akses…':'Periksa akses model'}</button>{accessResult&&<span className={accessResult.ok?'fs-access-ok':'fs-access-error'} role="status">{accessResult.text}</span>}</div>}</>
  };
  return <RenderTree tree={tree} slots={slots} attributes={attrs}/>;
}
