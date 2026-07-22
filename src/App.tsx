import { lazy,Suspense } from 'react';
import { HashRouter,Route,Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { StoreProvider } from './store';
import { Home } from './pages/Home';
const Library=lazy(()=>import('./pages/Library').then(m=>({default:m.Library})));
const Records=lazy(()=>import('./pages/Records').then(m=>({default:m.Records})));
const ImportPage=lazy(()=>import('./pages/Import').then(m=>({default:m.ImportPage})));
const Settings=lazy(()=>import('./pages/Settings').then(m=>({default:m.Settings})));
export default function App(){return <StoreProvider><HashRouter><Layout><Suspense fallback={<div className="route-loading"><i className="spinner"/> 正在打开工作台…</div>}><Routes><Route path="/" element={<Home/>}/><Route path="/library" element={<Library/>}/><Route path="/records" element={<Records/>}/><Route path="/import" element={<ImportPage/>}/><Route path="/settings" element={<Settings/>}/></Routes></Suspense></Layout></HashRouter></StoreProvider>}
