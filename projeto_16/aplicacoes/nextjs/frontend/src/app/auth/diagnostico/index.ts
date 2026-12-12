import {api} from '../../services/api';
export async function consultarSaude():Promise<boolean>{const {data}=await api().get<unknown>('/health');return typeof data==='object'&&data!==null&&'mode' in data&&data.mode==='technical-proof'&&'status' in data&&data.status==='ok'&&'service' in data&&data.service==='mock-central';}
