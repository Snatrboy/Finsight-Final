import {createContext,useContext} from 'react';
export const StreamlitBridgeContext=createContext(null);
export const useStreamlitBridge=()=>useContext(StreamlitBridgeContext);
