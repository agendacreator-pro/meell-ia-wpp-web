import {useEffect,useState} from 'react';
import {FileText,ExternalLink} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {openFile} from '@/lib/meell-queries';
export function PrivateMedia({path,kind,name}:{path:string;kind:string;name:string}){const [url,setUrl]=useState('');const [failed,setFailed]=useState(false);useEffect(()=>{let live=true;void openFile(path).then(v=>{if(live)setUrl(v);}).catch(()=>{if(live)setFailed(true);});return()=>{live=false;};},[path]);if(failed)return <span>Arquivo indisponível</span>;if(!url)return <span className="text-muted-foreground text-sm">Carregando arquivo…</span>;if(kind==='image')return <img src={url} alt={name}/>;if(kind==='audio')return <audio controls src={url} aria-label={name}/>;if(kind==='video')return <video controls src={url} aria-label={name}/>;return <Button asChild variant="outline"><a href={url} target="_blank" rel="noreferrer"><FileText/>{name}<ExternalLink/></a></Button>;}
