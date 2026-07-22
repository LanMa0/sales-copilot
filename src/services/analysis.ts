import type { Analysis,ProviderConfig,ScriptItem } from '../types';

const normalize=(s:string)=>s.toLowerCase().replace(/[，。！？,.!?\s]/g,'');
const bigrams=(s:string)=>{const n=normalize(s);const out=new Set<string>();for(let i=0;i<n.length-1;i++)out.add(n.slice(i,i+2));return out};
const similarity=(a:string,b:string)=>{const x=bigrams(a),y=bigrams(b);if(!x.size||!y.size)return 0;let hit=0;x.forEach(v=>{if(y.has(v))hit++});return 2*hit/(x.size+y.size)};

export function localAnalyze(input:string,items:ScriptItem[]):Analysis{
  const clean=normalize(input);let best:ScriptItem|undefined;let score=-1;
  for(const item of items){for(const keyword of item.keywords){const direct=clean.includes(normalize(keyword))?3+keyword.length/20:0;const fuzzy=similarity(input,keyword);const next=Math.max(direct,fuzzy);if(next>score){score=next;best=item}}}
  if(!best||score<.2)best=items.find(i=>i.category==='其他')||items.find(i=>i.category==='开场白')||items[0];
  if(!best)return {category:'其他',emotion:'未知',probability:45,strategy:'需求探索',reply:'我理解。方便具体说说您最在意的是价格、保障还是服务吗？',aiReply:'明白，我先不急着介绍。您现在最想先了解价格、保障，还是理赔服务？',followUp:'您目前最担心的是什么？',coach:'先澄清需求，不要在信息不足时强行成交。'};
  const probability=best.category==='比别人贵'?68:best.category==='考虑考虑'?52:best.category==='价格异议'?62:75;
  return {category:best.category,emotion:best.category==='价格异议'?'抗拒':best.category==='考虑考虑'?'犹豫':best.category==='比别人贵'?'比较中':'关注',probability,strategy:best.category==='比别人贵'?'同项对比':best.category==='价格异议'?'价值塑造':best.category==='考虑考虑'?'探明顾虑':'需求确认',reply:best.reply,aiReply:best.aiReply,followUp:best.followUp,coach:best.coach,matchedId:best.id};
}

function extractJson(raw:string){const match=raw.match(/\{[\s\S]*\}/);if(!match)throw new Error('AI 未返回有效 JSON');return JSON.parse(match[0])}
export async function aiAnalyze(input:string,items:ScriptItem[],config:ProviderConfig):Promise<Analysis>{
  const fallback=localAnalyze(input,items);if(config.provider==='local'||!config.apiKey)return fallback;
  const context=items.map(({category,title,keywords,reply,aiReply,followUp,coach})=>({category,title,keywords,reply,aiReply,followUp,coach}));
  const prompt=`你是专业车险销售教练。分析客户原话并严格返回 JSON，不要 markdown。字段：category、emotion、probability(0-100数字)、strategy、reply、aiReply、followUp、coach。优先引用知识库，不得虚构保险承诺。\n客户原话：${input}\n知识库：${JSON.stringify(context)}`;
  let raw='';
  if(config.provider==='gemini'){
    const model=config.model||'gemini-2.5-flash';
    const res=await fetch(`${config.baseUrl||'https://generativelanguage.googleapis.com/v1beta'}/models/${model}:generateContent?key=${config.apiKey}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{responseMimeType:'application/json'}})});
    if(!res.ok)throw new Error(`Gemini 请求失败：${res.status}`);const data=await res.json();raw=data.candidates?.[0]?.content?.parts?.[0]?.text||'';
  }else{
    const base=(config.baseUrl||(config.provider==='deepseek'?'https://api.deepseek.com':'https://api.openai.com/v1')).replace(/\/$/,'');
    const res=await fetch(`${base}/chat/completions`,{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${config.apiKey}`},body:JSON.stringify({model:config.model||(config.provider==='deepseek'?'deepseek-chat':'gpt-4.1-mini'),messages:[{role:'user',content:prompt}],response_format:{type:'json_object'},temperature:.25})});
    if(!res.ok)throw new Error(`AI 请求失败：${res.status}`);const data=await res.json();raw=data.choices?.[0]?.message?.content||'';
  }
  const parsed=extractJson(raw);return {...fallback,...parsed,probability:Number(parsed.probability)||fallback.probability};
}
