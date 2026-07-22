import { createContext,useContext } from 'react';
import { defaultKnowledge } from './data/knowledge';
import { usePersistentState } from './hooks/usePersistentState';
import type { ProviderConfig,RecordItem,ScriptItem } from './types';
type Store={knowledge:ScriptItem[];setKnowledge:React.Dispatch<React.SetStateAction<ScriptItem[]>>;records:RecordItem[];setRecords:React.Dispatch<React.SetStateAction<RecordItem[]>>;config:ProviderConfig;setConfig:React.Dispatch<React.SetStateAction<ProviderConfig>>};
const Ctx=createContext<Store|null>(null);
export function StoreProvider({children}:{children:React.ReactNode}){const [knowledge,setKnowledge]=usePersistentState<ScriptItem[]>('sales-copilot:knowledge:v1',defaultKnowledge);const [records,setRecords]=usePersistentState<RecordItem[]>('sales-copilot:records:v1',[]);const [config,setConfig]=usePersistentState<ProviderConfig>('sales-copilot:config:v1',{provider:'local',apiKey:'',baseUrl:'',model:''});return <Ctx.Provider value={{knowledge,setKnowledge,records,setRecords,config,setConfig}}>{children}</Ctx.Provider>}
export function useStore(){const c=useContext(Ctx);if(!c)throw new Error('Store missing');return c}
