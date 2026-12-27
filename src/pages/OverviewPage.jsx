import React, { useState } from 'react';
import tree from '../data/page_overview.json';
import { RenderTree } from '../components/RenderTree.jsx';
import { appData, aspects, sentiment, topModels, researchManifest, fmtInt, fmtPct, fmtScore, downloadCsv } from '../data/research.js';

export function OverviewPage({ active }) {
  const [source, setSource] = useState('model');
  const [appFilter, setAppFilter] = useState('all');
  const [aspectKey, setAspectKey] = useState('akses');
  const [split, setSplit] = useState('ood');
  const d=sentiment[source],sum=d.neg+d.neu+d.pos;
  const n=d.neg/sum*100,u=d.neu/sum*100;
  const apps=appData.filter(a=>appFilter==='all'||a.group===appFilter).sort((a,b)=>b.count-a.count);
  const models=topModels[split];
  const current=aspects.find(a=>a.key===aspectKey);
  const slots={
    dominantPct:fmtPct(d.neg/sum),
    sentimentLegend:[['Negatif',d.neg,'#f2663d'],['Netral',d.neu,'#b8a18a'],['Positif',d.pos,'#566977']].map(([name,num,color])=><div className="legend-row" key={name}><span className="legend-dot" style={{background:color}}/><span>{name}</span><b>{fmtPct(num/sum)}</b></div>),
    sentimentFoot:d.description,
    aspectList:aspects.map(a=><button type="button" key={a.key} className={`aspect-item ${a.key===aspectKey?'selected':''}`} onClick={()=>setAspectKey(a.key)} title={`${a.name}: ${fmtInt(a.mentioned)} ulasan`}><span className="aspect-name">{a.name}</span><span className="aspect-bar"><span className="aspect-fill" style={{display:'block',width:(a.mentioned/researchManifest.clean_reviews*100).toFixed(2)+'%',maxWidth:'100%'}}/></span><span className="aspect-value">{fmtPct(a.mentioned/researchManifest.clean_reviews)}</span></button>),
    aspectFoot:<><b>{current.name}</b> dibahas pada {fmtInt(current.mentioned)} dari {fmtInt(researchManifest.clean_reviews)} ulasan ({fmtPct(current.mentioned/researchManifest.clean_reviews)}).</>,
    appList:apps.map(a=><div key={a.name} className={`app-item ${a.group==='ood'?'ood':''}`} title={`${a.name}: ${fmtInt(a.count)} ulasan bersih`}><div className="app-info"><span className="app-name">{a.name}</span><span className="app-count">{fmtInt(a.count)}</span></div><div className="app-progress"><div className="app-progress-fill" style={{width:(a.count/8430*100).toFixed(1)+'%'}}/></div></div>),
    rankingRows:models.map((m,i)=><div key={m.id} className="ranking-row" title={`${m.name} | ${m.mode} | Presisi ${fmtScore(m.stats.presisi)} | Recall ${fmtScore(m.stats.recall)}`}><span className="rank-index">{String(i+1).padStart(2,'0')}</span><span className="rank-model">{m.name.replaceAll(' | ',' · ')}</span><span className="phase-tag">Fase {m.phase}</span><span className="f1-track"><span className="f1-fill" style={{display:'block',width:(m.stats.F1_pasangan*100).toFixed(2)+'%'}}/></span><span className="f1-num">{fmtScore(m.stats.F1_pasangan)}</span></div>),
    rankFirst:`F1 terbaik: ${fmtScore(models[0].stats.F1_pasangan)}`
  };
  const attributes={
    overview:{hidden:!active},
    sourceModel:{className:source==='model'?'active':'','aria-pressed':source==='model',onClick:()=>setSource('model')},
    sourceManual:{className:source==='manual'?'active':'','aria-pressed':source==='manual',onClick:()=>setSource('manual')},
    sentimentDonut:{style:{background:`conic-gradient(#f2663d 0 ${n}%,#b8a18a ${n}% ${n+u}%,#566977 ${n+u}% 100%)`},'aria-label':`Negatif ${fmtPct(d.neg/sum)}, netral ${fmtPct(d.neu/sum)}, positif ${fmtPct(d.pos/sum)}`},
    downloadReport:{onClick:()=>downloadCsv(`finsight_top5_${split}.csv`,[['model','fase','mode','F1_pasangan','presisi','recall'],...models.map(m=>[m.name,m.phase,m.mode,m.stats.F1_pasangan,m.stats.presisi,m.stats.recall])])}
  };
  const decorate=(node,props)=>{
    const val=node.props?.['data-app-filter'];
    if(val){props.className=`filter-pill ${appFilter===val?'active':''}`;props['aria-pressed']=appFilter===val;props.onClick=()=>setAppFilter(val)}
    const s=node.props?.['data-model-split'];
    if(s){props.className=split===s?'active':'';props['aria-pressed']=split===s;props.onClick=()=>setSplit(s)}
    return props;
  };
  return <RenderTree tree={tree} slots={slots} attributes={attributes} decorate={decorate}/>;
}
