import type {ReactNode} from 'react';
import {Inbox,LoaderCircle,AlertCircle} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {Dialog,DialogContent,DialogTitle,DialogDescription} from '@/components/ui/dialog';
export function Empty({title,description,icon:Icon=Inbox,action}:{title:string;description:string;icon?:typeof Inbox;action?:ReactNode}){return <div className="empty-state"><div className="empty-icon"><Icon size={26}/></div><h3>{title}</h3><p>{description}</p>{action}</div>;}
export function PageTitle({title,description,action}:{title:string;description:string;action?:ReactNode}){return <div className="page-title"><div><h1>{title}</h1><p>{description}</p></div>{action}</div>;}
export function Field({label,children}:{label:string;children:ReactNode}){return <label className="field"><span>{label}</span>{children}</label>;}
export function Loading(){return <div className="empty-state"><LoaderCircle className="animate-spin"/><p>Carregando dados…</p></div>;}
export function Failure({retry}:{retry:()=>void}){return <Empty title="Não foi possível carregar" description="Seus dados continuam preservados. Tente novamente." icon={AlertCircle} action={<Button variant="outline" onClick={retry}>Tentar novamente</Button>}/>;}
export function Modal({open,onOpenChange,title,description,children}:{open:boolean;onOpenChange:(open:boolean)=>void;title:string;description:string;children:ReactNode}){return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent className="max-h-[90dvh] overflow-y-auto"><DialogTitle>{title}</DialogTitle><DialogDescription>{description}</DialogDescription>{children}</DialogContent></Dialog>;}
