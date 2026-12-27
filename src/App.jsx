import React from 'react';
import { Workspace } from './components/Workspace.jsx';

import { StreamlitBridgeContext } from './streamlit/BridgeContext.jsx';
export default function App({ bridge=null }){
  return <StreamlitBridgeContext.Provider value={bridge}><Workspace/></StreamlitBridgeContext.Provider>;
}
