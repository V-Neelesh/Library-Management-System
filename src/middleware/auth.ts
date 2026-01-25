import { Request, Response, NextFunction } from 'express';

// Simple placeholder auth middleware (extend with real token validation as needed)
export function requireAuth(_req: Request, _res: Response, next: NextFunction) {
    next();
}
