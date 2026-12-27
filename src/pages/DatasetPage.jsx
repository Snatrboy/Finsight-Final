import React,{useState} from 'react';
import tree from '../data/page_dataset.json';
import { RenderTree } from '../components/RenderTree.jsx';
import { rawDistributions,datasetAppCounts,aspectKeys,aspectNames,fmtInt,downloadCsv } from '../data/research.js';

export function DatasetPage({active}) {
  const [app,setApp]=useState('all');
  const [source,setSource]=useState('model');
  const [kind,setKind]=useState('mentioned');
  const selected=app==='all'?rawDistributions:[rawDistributions[Number(app)]];
  const src=source==='manual'?1:2;
  const matrix=aspectKeys.map((_,i)=>[0,1,2,3].map(c=>selected.reduce((sum,a)=>sum+a[src][i][c],0)));
  const totals=[0,1,2,3].map(c=>matrix.reduce((sum,r)=>sum+r[c],0));
  const mentioned=kind==='mentioned';
  const sum=(mentioned?totals.slice(1):totals).reduce((a,b)=>a+b,0);
  const columns=[['Negatif',1,'#ec8060'],['Netral',2,'#baaa92'],['Positif',3,'#5d7280'],...(!mentioned?[['Tidak dibahas',0,'#bcbdb9']]:[])];
  const slots={
    dataApp:<><option value="all">Semua aplikasi (10)</option>{rawDistributions.map((a,i)=><option value={String(i)} key={a[0]}>{a[0]}</option>)}</>,
    datasetSummaryDesc:`${app==='all'?'10 aplikasi':rawDistributions[+app][0]} · ${source==='manual'?'label manual':'prediksi model'}`,
    datasetSummary:<><div style={{fontSize:36,letterSpacing:'-.06em',fontWeight:760}}>{fmtInt(sum)}</div><p className="field-help" style={{margin:'-7px 0 8px'}}>Total label aspek {mentioned?'yang dibahas':'termasuk tidak dibahas'}</p>{columns.map(([name,c,color])=><div className="graph-row" key={name}><span className="name">{name}</span><div className="mini-progress"><span style={{width:(sum?totals[c]/sum*100:0)+'%',background:color}}/></div><span className="score">{fmtInt(totals[c])}</span></div>)}</>,
    datasetBars:matrix.map((row,i)=>{const idx=mentioned?[1,2,3]:[0,1,2,3],total=idx.reduce((s,c)=>s+row[c],0);const classes=['not','neg','neu','pos'];return <div className="stacked-row" key={aspectKeys[i]}><span className="name">{aspectNames[i]}</span><div className="stacked" title={`${aspectNames[i]}: ${idx.map(c=>`${classes[c]} ${row[c]}`).join(', ')}`}>{idx.map(c=><span key={c} className={classes[c]} style={{width:(total?row[c]/total*100:0)+'%'}}/>)}</div><span className="total">{fmtInt(total)}</span></div>}),
    datasetRows:matrix.map((r,i)=><tr key={aspectKeys[i]}><td><strong>{aspectNames[i]}</strong></td>{r.map((n,j)=><td key={j}>{fmtInt(n)}</td>)}</tr>),
    datasetApps:datasetAppCounts.map(([name,n,g])=><div className="graph-row" key={name}><span className="name">{name} <small style={{color:'var(--muted)'}}>{g.toUpperCase()}</small></span><div className="mini-progress"><span style={{width:n/8430*100+'%',background:g==='ood'?'var(--accent)':'#53534e'}}/></div><span className="score">{fmtInt(n)}</span></div>)
  };
  const attrs={
    dataset:{hidden:!active},
    dataApp:{value:app,onChange:e=>setApp(e.target.value)},
    dataSource:{value:source,onChange:e=>setSource(e.target.value)},
    dataClass:{value:kind,onChange:e=>setKind(e.target.value)},
    legendNot:{hidden:mentioned},
    downloadDataset:{onClick:()=>downloadCsv('finsight_distribusi_'+source+'.csv',[['aspek','tidak_dibahas','negatif','netral','positif'],...matrix.map((r,i)=>[aspectNames[i],...r])])}
  };
  return <RenderTree tree={tree} slots={slots} attributes={attrs}/>;
}
