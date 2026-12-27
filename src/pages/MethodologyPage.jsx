import React,{useState} from 'react';
import tree from '../data/page_methodology.json';
import { RenderTree } from '../components/RenderTree.jsx';
import { modelRegistry,aspectNames } from '../data/research.js';

export function MethodologyPage({active}) {
  const [family,setFamily]=useState('all');
  const [limit,setLimit]=useState(10);
  const models=modelRegistry.filter(m=>family==='all'||(family==='bert'?['bert','indolem'].includes(m.family):m.family===family));
  const slots={
    methodAspectCards:aspectNames.map((name,i)=><div className="aspect-mini" key={name}><span className="num">{String(i+1).padStart(2,'0')}</span><span>{name}</span></div>),
    methodModels:models.slice(0,limit).map(m=><tr key={m.id}><td><strong>{m.name}</strong></td><td>{m.phase}</td><td>{m.mode}</td><td><code style={{fontSize:10}}>{m.id}</code></td></tr>),
    methodCount:`${Math.min(limit,models.length)} dari ${models.length} konfigurasi`
  };
  const attrs={
    methodology:{hidden:!active},
    methodFamily:{value:family,onChange:e=>{setFamily(e.target.value);setLimit(10)}},
    methodMore:{hidden:limit>=models.length,onClick:()=>setLimit(v=>v+10)}
  };
  return <RenderTree tree={tree} slots={slots} attributes={attrs}/>;
}
