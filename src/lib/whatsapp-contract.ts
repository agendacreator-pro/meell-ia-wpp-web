import {z} from 'zod';
// These payloads are exchanged server-to-server. Session keys never enter this contract.
export const connectionStatusSchema=z.enum(['not_configured','disconnected','connecting','qr_pending','connected','error']);
export const connectionEventSchema=z.object({event_id:z.string().uuid(),occurred_at:z.string().datetime(),type:z.enum(['connection','message','delivery','presence','incident']),payload:z.record(z.string(),z.unknown())});
export const messagePayloadSchema=z.object({external_id:z.string().min(1),phone:z.string().min(8),contact_name:z.string(),direction:z.enum(['incoming','outgoing']),kind:z.enum(['text','audio','image','video','document']),body:z.string().optional(),media_reference:z.string().optional(),occurred_at:z.string().datetime()});
export const presencePayloadSchema=z.object({conversation_id:z.string().uuid(),state:z.enum(['typing','recording','idle']),expires_at:z.string().datetime()});
export interface WhatsAppAdapter { connect():Promise<{request_id:string}>; reconnect():Promise<{request_id:string}>; disconnect():Promise<void>; status():Promise<{status:z.infer<typeof connectionStatusSchema>;phone:string|null;profile_name:string|null;last_synced_at:string|null}>; sendMessage(input:z.infer<typeof messagePayloadSchema>):Promise<{external_id:string;status:'pending'}>; }
export const integrationUnavailable='O serviço de conexão WhatsApp ainda não foi integrado. Nenhuma conexão ou envio foi realizado.';
