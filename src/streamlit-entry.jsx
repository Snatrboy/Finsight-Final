import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.jsx';
import './styles/streamlit.css';

// One React root and request queue per Streamlit v2 component instance.
const components=new WeakMap();
let nextRequest=0;

function makeBridge(){
  return {
    mode:'streamlit', models:[], maxBatch:20, access:false,
    queue:new Map(), trigger:null,
    predictReview(modelId,text){return this.send('predict',modelId,{text})},
    predictBatch(modelId,texts){return this.send('batch',modelId,{texts})},
    checkAccess(modelId){return this.send('check_access',modelId,{})},
    send(type,modelId,values){
      const id=`fs-${Date.now().toString(36)}-${++nextRequest}`;
      return new Promise((resolve,reject)=>{
        this.queue.set(id,{resolve,reject});
        try{if(typeof this.trigger!=='function')throw new Error('Koneksi komponen ke Streamlit belum siap. Muat ulang halaman.');this.trigger('action',{id,type,model_id:modelId,...values})}
        catch(err){this.queue.delete(id);reject(err)}
      });
    },
    receive(data,trigger){
      this.trigger=trigger;
      this.models=Array.isArray(data?.models)?data.models:[];
      this.maxBatch=Number(data?.max_batch)||20;
      this.access=Boolean(data?.model_access_configured);
      const message=data?.response;
      if(message && this.queue.has(message.id)){
        const job=this.queue.get(message.id);
        this.queue.delete(message.id);
        if(message.ok)job.resolve(message.payload);
        else job.reject(new Error(message.error||'Inferensi belum berhasil.'));
      }
    },
    close(){for(const job of this.queue.values())job.reject(new Error('Halaman dimuat ulang sebelum permintaan selesai.'));this.queue.clear()}
  };
}

export default function renderFinSight({parentElement,data,setTriggerValue}){
  const mount=parentElement.querySelector('#finsight-root');
  if(!mount)throw new Error('Root React FinSight tidak ditemukan');
  let instance=components.get(parentElement);
  if(!instance){
    const bridge=makeBridge();
    instance={root:createRoot(mount),bridge};
    components.set(parentElement,instance);
  }
  instance.bridge.receive(data,setTriggerValue);
  instance.root.render(<App bridge={instance.bridge}/>);
  return ()=>{
    const current=components.get(parentElement);
    if(current){current.bridge.close();current.root.unmount();components.delete(parentElement)}
  };
}
