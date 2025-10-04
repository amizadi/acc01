// types/global.d.ts
declare module 'next' {
  export interface NextApiRequest {
    user?: any;
  }
  export interface NextApiResponse {}
}

declare module 'jsonwebtoken' {
  export interface JwtPayload {
    userId: string;
    email: string;
  }
  
  export function sign(payload: any, secret: string, options?: any): string;
  export function verify(token: string, secret: string): JwtPayload;
}