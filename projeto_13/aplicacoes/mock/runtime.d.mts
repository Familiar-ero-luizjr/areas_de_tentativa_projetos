export class MockError extends Error { status:number; code:string }
export function browserMock(): { handle(method:string,path:string,body?:Record<string,unknown>):Promise<{status:number;data:unknown}> };
