import type { ButtonHTMLAttributes,HTMLAttributes,InputHTMLAttributes,ReactNode,TextareaHTMLAttributes } from 'react';
import { motion } from 'framer-motion';
export const cn=(...v:(string|false|undefined)[])=>v.filter(Boolean).join(' ');
export function Button({className='',variant='primary',...props}:ButtonHTMLAttributes<HTMLButtonElement>&{variant?:'primary'|'secondary'|'ghost'|'danger'}){return <button type="button" className={cn('btn',`btn-${variant}`,className)} {...props}/>}
export function Card({className='',...props}:HTMLAttributes<HTMLDivElement>){return <div className={cn('card',className)} {...props}/>}
export function Input({className='',...props}:InputHTMLAttributes<HTMLInputElement>){return <input className={cn('input',className)} {...props}/>}
export function Textarea({className='',...props}:TextareaHTMLAttributes<HTMLTextAreaElement>){return <textarea className={cn('input textarea',className)} {...props}/>}
export function Badge({children,tone='gray'}:{children:ReactNode;tone?:'gray'|'blue'|'green'|'orange'}){return <span className={`badge badge-${tone}`}>{children}</span>}
export function Modal({open,onClose,title,children}:{open:boolean;onClose:()=>void;title:string;children:ReactNode}){if(!open)return null;return <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} onMouseDown={e=>e.target===e.currentTarget&&onClose()}><motion.div className="modal" initial={{opacity:0,y:18,scale:.98}} animate={{opacity:1,y:0,scale:1}}><div className="modal-head"><h2>{title}</h2><Button variant="ghost" onClick={onClose} aria-label="关闭">✕</Button></div>{children}</motion.div></motion.div>}
