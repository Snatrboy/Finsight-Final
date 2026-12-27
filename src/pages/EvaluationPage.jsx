import React,{useMemo,useState} from 'react';
import tree from '../data/page_evaluation.json';
import cmID from '../assets/cm_terbaik_per_aspek_test_id.png';
import cmOOD from '../assets/cm_terbaik_per_aspek_test_ood.png';
import { RenderTree } from '../components/RenderTree.jsx';
import { modelRegistry,historicalComparisons,researchRuns,classificationReports,combinedReports,researchManifest,fmtInt,fmtScore,downloadCsv } from '../data/research.js';

export function EvaluationPage({active}) {
  const [split,setSplit]=useState('test_ood');
  const [phase,setPhase]=useState('all');
  const [metric,setMetric]=useState('F1_pasangan');
  const [search,setSearch]=useState('');
  const [limit,setLimit]=useState(10);
  const [cmSplit,setCmSplit]=useState('test_ood');
  const [rawLimit,setRawLimit]=useState(12);
  const [reportView,setReportView]=useState('per_aspek');
  const [reportModel,setReportModel]=useState('');
  const [reportAspect,setReportAspect]=useState('Semua aspek');
  const [reportSplit,setReportSplit]=useState('test_id');
  const reportSource=reportView==='per_aspek'?classificationReports:combinedReports;
  const reportModels=[...new Set(reportSource.map(r=>`${r.model} | ${r.data}`))];
  const effectiveReportModel=reportModels.includes(reportModel)?reportModel:reportModels[0];
  const reportRows=reportSource.filter(r=>`${r.model} | ${r.data}`===effectiveReportModel && r.uji===reportSplit && (reportView==='gabungan'||reportAspect==='Semua aspek'||r.aspek===reportAspect));
  const reportAspects=['Semua aspek',...new Set(classificationReports.map(r=>r.aspek))];
  const rows=useMemo(()=>modelRegistry.filter(m=>(phase==='all'||phase===m.phase)&&`${m.name} ${m.mode}`.toLowerCase().includes(search.toLowerCase().trim())).map(m=>({...m,stats:split==='test_id'?m.idMetrics:m.oodMetrics})).sort((a,b)=>b.stats[metric]-a.stats[metric]),[split,phase,metric,search]);
  
  const slots={
    studySize:`${researchManifest.research_evaluations} evaluasi; ${researchManifest.research_configurations} konfigurasi penelitian`,
    bestID:fmtScore(Math.max(...modelRegistry.map(m=>m.idMetrics.F1_pasangan))),
    bestOOD:fmtScore(Math.max(...modelRegistry.map(m=>m.oodMetrics.F1_pasangan))),
    evalChart:rows.length?rows.slice(0,10).map((m,i)=><div className="graph-row" key={m.id} title={m.name+' · '+m.mode}><span className="name">{i+1}. {m.name} <small style={{color:'var(--muted)'}}>{m.phase}</small></span><div className="mini-progress"><span style={{width:(100*Number(m.stats[metric])).toFixed(2)+'%'}}/></div><span className="score">{fmtScore(m.stats[metric])}</span></div>):<div className="result-empty"><strong>Tidak ada model</strong><p>Ubah filter untuk menampilkan konfigurasi lain.</p></div>,
    evalRows:rows.slice(0,limit).map(m=><tr key={m.id}><td><strong>{m.name}</strong></td><td>{m.phase}</td><td>{m.mode}</td><td><strong>{fmtScore(m.stats.F1_pasangan)}</strong>{m.seedCount>1?<small style={{display:'block',color:'var(--muted)'}}>± {fmtScore((split==='test_id'?m.idStd:m.oodStd).F1_pasangan)} · n={m.seedCount}</small>:null}</td><td>{fmtScore(m.stats.presisi)}</td><td>{fmtScore(m.stats.recall)}</td></tr>),
    evalCount:`Menampilkan ${Math.min(limit,rows.length)} dari ${rows.length} konfigurasi · nilai rerata per run`,
    runArchive:<><p className="field-help">{researchRuns.length} hasil evaluasi individual (termasuk pengulangan seed); pilih split dan fase melalui filter evaluasi di atas.</p><div className="table-wrap"><table className="data-table"><thead><tr><th>Model</th><th>Augmentasi</th><th>Seed</th><th>Split</th><th>F1 pasangan</th><th>Presisi</th><th>Recall</th></tr></thead><tbody>{researchRuns.filter(r=>r.uji===split&&(phase==='all'||(r.aug.startsWith('gold+pseudo')||r.model.includes('+ semi-otomatis')?'B':'A')===phase)).slice(0,rawLimit).map((r,i)=><tr key={i}><td>{r.model}</td><td>{r.aug}</td><td>{r.seed}</td><td>{r.uji}</td><td><strong>{fmtScore(r.F1_pasangan)}</strong></td><td>{fmtScore(r.presisi)}</td><td>{fmtScore(r.recall)}</td></tr>)}</tbody></table></div><div className="table-toolbar" style={{marginTop:12}}><button type="button" className="outline-button" onClick={()=>setRawLimit(n=>n+24)}>Tampilkan lebih banyak</button><button type="button" className="outline-button" onClick={()=>downloadCsv('finsight_semua_run.csv',[['model','aug','uji','seed','F1_pasangan','presisi','recall','F1_deteksi','F1_sentimen','akurasi'],...researchRuns.map(r=>[r.model,r.aug,r.uji,r.seed,r.F1_pasangan,r.presisi,r.recall,r.F1_deteksi,r.F1_sentimen,r.akurasi])])}>Unduh seluruh 292 evaluasi</button></div></>,
    cmReport:<div><img src={cmSplit==='test_id'?cmID:cmOOD} alt={`Enam confusion matrix IndoBERT mean-pool EDA lengkap — ${cmSplit}`} style={{width:'100%',height:'auto',borderRadius:8}} loading='lazy'/><p className='field-help' style={{marginTop:10}}>Matriks untuk IndoBERT mean-pool + EDA lengkap dari hasil penelitian folder 3, bukan matriks untuk seluruh konfigurasi.</p></div>,
    researchReport:<div className="fs-report-workspace">
      <div className="fs-report-intro"><div><span className="fs-kicker">CLASSIFICATION REPORT</span><h3>Laporan per kelas dan aspek</h3><p>Angka asli dari arsip penelitian Drive 3. Pilih jenis laporan, model, dan dataset uji.</p></div><span className="fs-report-count">{reportRows.length} baris</span></div>
      <div className="fs-report-controls">
        <label className="field">Jenis laporan<select value={reportView} onChange={e=>{setReportView(e.target.value);setReportModel('')}}><option value="per_aspek">Per aspek (6 aspek)</option><option value="gabungan">Gabungan (semua aspek)</option></select></label>
        <label className="field">Model tersedia<select value={effectiveReportModel||''} onChange={e=>setReportModel(e.target.value)}>{reportModels.map(name=><option key={name} value={name}>{name}</option>)}</select></label>
        <label className="field">Dataset uji<select value={reportSplit} onChange={e=>setReportSplit(e.target.value)}><option value="test_id">In-Domain</option><option value="test_ood">Out-of-Domain</option></select></label>
        {reportView==='per_aspek'&&<label className="field">Aspek<select value={reportAspect} onChange={e=>setReportAspect(e.target.value)}>{reportAspects.map(a=><option value={a} key={a}>{a}</option>)}</select></label>}
      </div>
      <div className="fs-report-toolbar"><span>Precision, recall, F1 dan support</span><button type="button" className="outline-button" disabled={!reportRows.length} onClick={()=>downloadCsv(`finsight_classification_report_${reportView}_${reportSplit}.csv`,[[...Object.keys(reportRows[0]||{})],...reportRows.map(r=>Object.values(r))])}>Unduh CSV terfilter</button></div>
      {reportRows.length?<div className="table-wrap fs-report-table"><table className="data-table"><thead><tr>{reportView==='per_aspek'&&<th>Aspek</th>}<th>Kelas</th><th>Precision</th><th>Recall</th><th>F1-score</th><th>Support</th></tr></thead><tbody>{reportRows.map((r,i)=><tr key={i}>{reportView==='per_aspek'&&<td>{r.aspek}</td>}<td><strong>{r.kelas}</strong></td><td>{r.presisi==null?'—':fmtScore(r.presisi)}</td><td>{r.recall==null?'—':fmtScore(r.recall)}</td><td><strong>{r.F1==null?'—':fmtScore(r.F1)}</strong></td><td>{fmtInt(r.support)}</td></tr>)}</tbody></table></div>:<div className="fs-report-empty">Belum tersedia classification report untuk kombinasi ini di folder penelitian.</div>}
      <p className="field-help fs-report-note">Laporan hanya ditampilkan untuk konfigurasi yang benar-benar memiliki file classification report di Drive 3. Angka ini tidak direkonstruksi dari metrik rata-rata atau bobot model inference.</p>
    </div>,
    phaseCompareRows:historicalComparisons.map((r,i)=><tr key={i}><td><strong>{r[0]}</strong></td><td>{r[1]}</td><td>{fmtScore(r[2])}</td><td>{fmtScore(r[3])}</td><td style={{color:'var(--accent)',fontWeight:700}}>+{fmtScore(r[4])}</td></tr>)
  };
  const reset=x=>{x();setLimit(10)};
  const attrs={
    evaluation:{hidden:!active},
    evalSplit:{value:split,onChange:e=>reset(()=>setSplit(e.target.value))},
    evalPhase:{value:phase,onChange:e=>reset(()=>setPhase(e.target.value))},
    evalMetric:{value:metric,onChange:e=>reset(()=>setMetric(e.target.value))},
    evalSearch:{value:search,onChange:e=>reset(()=>setSearch(e.target.value))},
    evalMore:{hidden:limit>=rows.length,onClick:()=>setLimit(v=>v+10)},
    downloadEval:{onClick:()=>downloadCsv('finsight_evaluasi_rerata_'+split+'.csv',[['model','fase','mode','split','n_run','F1_pasangan_mean','F1_pasangan_std','presisi_mean','recall_mean','F1_deteksi_mean','F1_sentimen_mean','akurasi_mean'],...rows.map(m=>[m.name,m.phase,m.mode,split,m.seedCount,m.stats.F1_pasangan,(split==='test_id'?m.idStd:m.oodStd).F1_pasangan,m.stats.presisi,m.stats.recall,m.stats.F1_deteksi,m.stats.F1_sentimen,m.stats.akurasi])])},
    cmSplit:{value:cmSplit,onChange:e=>setCmSplit(e.target.value)},
  };
  return <RenderTree tree={tree} slots={slots} attributes={attrs}/>;
}
