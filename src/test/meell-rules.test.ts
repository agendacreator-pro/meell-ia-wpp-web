import {describe,it,expect} from 'vitest';
import {confirmedSales,conversion,sentMessages,safeUrl} from '@/lib/meell';
import {presencePayloadSchema} from '@/lib/whatsapp-contract';
describe('Meell business rules',()=>{
 it('does not count a checkout sent as a completed sale',()=>{expect(confirmedSales([{status:'checkout_sent'},{status:'confirmed'},{status:'cancelled'}])).toBe(1);});
 it('does not invent a conversion rate when no conversations exist',()=>{expect(conversion(0,0)).toBeNull();});
 it('calculates conversion using confirmed sales over conversations',()=>{expect(conversion(2,10)).toBe(20);});
 it('does not count pending or failed outgoing messages as sent',()=>{expect(sentMessages([{direction:'outgoing',delivery_status:'pending'},{direction:'outgoing',delivery_status:'failed'},{direction:'outgoing',delivery_status:'sent'},{direction:'incoming',delivery_status:'read'}])).toBe(1);});
 it('rejects non-http external links',()=>{expect(safeUrl('javascript:alert(1)')).toBe(false);expect(safeUrl('https://meell.com')).toBe(true);});
 it('requires a service-provided expiration for typing or recording state',()=>{expect(presencePayloadSchema.safeParse({conversation_id:'123e4567-e89b-12d3-a456-426614174000',state:'typing'}).success).toBe(false);});
});
