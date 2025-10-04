// types/express.d.ts
import { JwtPayload } from 'jsonwebtoken';

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload & {
        companyId: string;
        userId: string;
        email: string;
      };
    }
  }
}

export {};