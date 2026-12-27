import {useEffect,useState} from 'react';
import {fetchModels} from '../services/api.js';
import {useStreamlitBridge} from '../streamlit/BridgeContext.jsx';

// Server decides which inference configurations can run on its actual hardware.
// Prediction and batch use the server registry; research evaluation uses Drive 3 aggregates.
export function useApiModels(active){
  const bridge=useStreamlitBridge();
  const [availability,setAvailability]=useState({status:'loading',ids:null,maxBatch:500,error:''});
  useEffect(()=>{
    if(!active||bridge)return;
    let cancelled=false;
    fetchModels().then(payload=>{
      if(!cancelled)setAvailability({status:'ready',ids:new Set(payload.models.map(m=>m.model_id)),maxBatch:payload.max_batch??500,error:''});
    }).catch(e=>{
      if(!cancelled)setAvailability({status:'error',ids:new Set(),maxBatch:500,error:e.message});
    });
    return ()=>{cancelled=true};
  },[active,bridge]);
  if(bridge){
    return {status:'ready',ids:new Set(bridge.models.map(m=>m.model_id)),maxBatch:bridge.maxBatch,accessConfigured:bridge.access,error:bridge.access?'':'Akses model belum diatur. Tambahkan HF_TOKEN pada Streamlit Secrets atau FINSIGHT_MODEL_DIR untuk penggunaan lokal.'};
  }
  return availability;
}
