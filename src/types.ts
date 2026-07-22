export type Category='开场白'|'价格异议'|'考虑考虑'|'比别人贵'|'不想购买'|'服务问题'|'理赔问题'|'其他';
export interface ScriptItem{id:string;category:Category;title:string;keywords:string[];reply:string;aiReply:string;followUp:string;coach:string;source?:string;original?:string}
export interface Analysis{category:Category;emotion:string;probability:number;strategy:string;reply:string;aiReply:string;followUp:string;coach:string;matchedId?:string}
export interface RecordItem{id:string;createdAt:string;customerText:string;analysis:Analysis}
export interface ProviderConfig{provider:'openai'|'gemini'|'deepseek'|'local';apiKey:string;baseUrl:string;model:string}
