import React,{useCallback,useEffect,useRef,useState} from 'react';
import shell from '../data/shell.json';
import { RenderTree } from './RenderTree.jsx';
import { OverviewPage } from '../pages/OverviewPage.jsx';
import { PredictionPage } from '../pages/PredictionPage.jsx';
import { BatchPage } from '../pages/BatchPage.jsx';
import { EvaluationPage } from '../pages/EvaluationPage.jsx';
import { DatasetPage } from '../pages/DatasetPage.jsx';
import { MethodologyPage } from '../pages/MethodologyPage.jsx';
import { appData,topModels,fmtInt,fmtScore } from '../data/research.js';

const ROUTES=['overview','prediction','batch','evaluation','dataset','methodology'];
const TITLES={overview:'Overview',prediction:'Prediksi Langsung',batch:'Prediksi Batch',evaluation:'Evaluasi Model',dataset:'Eksplorasi Dataset',methodology:'Metodologi'};
const readRoute=()=>{const hash=window.location.hash.replace(/^#/, '');return ROUTES.includes(hash)?hash:'overview'};

export function Workspace(){
  const [view,setView]=useState(readRoute);
  const [dark,setDark]=useState(()=>{try{return window.localStorage.getItem('finsight.theme')==='dark'}catch{return false}});
  const [toast,setToast]=useState('');
  const [searchOpen,setSearchOpen]=useState(false);
  const [search,setSearch]=useState('');
  const searchRef=useRef(null);

  const notify=useCallback(text=>setToast(text),[]);
  useEffect(()=>{if(!toast)return;const id=setTimeout(()=>setToast(''),3600);return ()=>clearTimeout(id)},[toast]);
  useEffect(()=>{try{window.localStorage.setItem('finsight.theme',dark?'dark':'light')}catch{}},[dark]);
  useEffect(()=>{const onHash=()=>setView(readRoute());window.addEventListener('hashchange',onHash);return ()=>window.removeEventListener('hashchange',onHash)},[]);
  useEffect(()=>{document.title=`FinSight — ${TITLES[view]}`;window.scrollTo({top:0,behavior:'instant'})},[view]);
  useEffect(()=>{if(searchOpen)searchRef.current?.focus()},[searchOpen]);
  useEffect(()=>{const key=e=>{if(e.key==='Escape')setSearchOpen(false);if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setSearchOpen(true)}};window.addEventListener('keydown',key);return ()=>window.removeEventListener('keydown',key)},[]);
  function navigate(page){if(!ROUTES.includes(page))return;setSearchOpen(false);setView(page);if(window.location.hash!=='#'+page)window.location.hash=page}
  const toggleTheme=()=>setDark(v=>!v);
  const query=search.trim().toLocaleLowerCase('id');
  const searchItems=query?[
    ...appData.filter(a=>a.name.toLocaleLowerCase('id').includes(query)).map(a=>({key:'a'+a.name,name:a.name,meta:`Aplikasi ${a.group.toUpperCase()}`,value:fmtInt(a.count),page:'dataset'})),
    ...topModels.ood.filter(m=>m.name.toLocaleLowerCase('id').includes(query)).map(m=>({key:'m'+m.id,name:m.name,meta:`Fase ${m.phase}`,value:fmtScore(m.stats.F1_pasangan),page:'evaluation'}))
  ]:[];
  const attrs={
    openSearch:{onClick:()=>{setSearch('');setSearchOpen(true)}},
    openHelp:{onClick:()=>notify('FinSight 2.0 menggunakan data penelitian asli. Prediksi menggunakan Python di Streamlit; akses Hugging Face harus dikonfigurasi.')},
    sidebarHelp:{onClick:()=>notify('Label manual dan prediksi model ditampilkan terpisah. Lihat halaman Methodology.')},
    mobileTopTheme:{onClick:toggleTheme},themeButton:{onClick:toggleTheme},mobileTheme:{onClick:toggleTheme},
    themeIcon:{children:null},
    searchOverlay:{className:`search-overlay ${searchOpen?'open':''}`,onClick:e=>{if(e.target===e.currentTarget)setSearchOpen(false)}},
    searchInput:{ref:searchRef,value:search,onChange:e=>setSearch(e.target.value)},
    closeSearch:{onClick:()=>setSearchOpen(false)},
    toast:{className:`toast ${toast?'show':''}`}
  };
  const slots={
    toast:toast,
    searchResults:!query?<div className="search-hint">Ketik nama aplikasi atau model untuk mencari pada data FinSight.</div>:searchItems.length?searchItems.map(x=><button className="search-result" key={x.key} onClick={()=>navigate(x.page)}><span>{x.name} <small style={{color:'var(--muted)'}}>· {x.meta}</small></span><b>{x.value}</b></button>):<div className="search-hint">Tidak ada kecocokan pada data yang tersedia.</div>,
    themeIcon:<use href={dark?'#ic-moon':'#ic-sun'}/>,
    mobileTopThemeIcon:<use href={dark?'#ic-moon':'#ic-sun'}/>
  };
  const decorate=(node,props)=>{
    const page=node.props?.['data-view'];
    if(page){
      props.className=[(props.className||'').replace(/\bactive\b/g,'').trim(),page===view?'active':''].filter(Boolean).join(' ');
      if(page===view)props['aria-current']='page';else delete props['aria-current'];
      props.onClick=()=>navigate(page);
    }
    const upcoming=node.props?.['data-upcoming'];
    if(upcoming)props.onClick=()=>notify(`${upcoming} belum tersedia pada aplikasi ini.`);
    if(node.tag==='a'&&node.props?.href==='#overview')props.onClick=e=>{e.preventDefault();navigate('overview')};
    return props;
  };
  const shared={attributes:attrs,slots,decorate};
  return <div className={`fs-surface${dark?" dark":""}`}>
    <RenderTree tree={shell.sprite}/>
    <div className="workspace">
      <RenderTree tree={shell.header} {...shared}/>
      <div className="body-layout">
        <RenderTree tree={shell.rail} {...shared}/>
        <OverviewPage active={view==='overview'}/>
        <PredictionPage active={view==='prediction'} notify={notify}/>
        <BatchPage active={view==='batch'} notify={notify}/>
        <EvaluationPage active={view==='evaluation'}/>
        <DatasetPage active={view==='dataset'}/>
        <MethodologyPage active={view==='methodology'}/>
      </div>
    </div>
    <RenderTree tree={shell.mobileActions} {...shared}/>
    <RenderTree tree={shell.toast} {...shared}/>
    <RenderTree tree={shell.searchOverlay} {...shared}/>
  </div>;
}
