import jwt from 'jsonwebtoken';
import { NextRequest } from 'next/server';

export type Claims = { userId: string; email: string };

export function sign(claims: Claims): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET not set');
  return jwt.sign(claims, secret, { expiresIn: '7d' });
}

export function verify(token: string): Claims {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET not set');
  return jwt.verify(token, secret) as Claims;
}

export function requireUser(req: NextRequest): Claims {
  const auth = req.headers.get('authorization');
  if (!auth?.startsWith('Bearer ')) throw new Error('unauthorized');
  return verify(auth.slice('Bearer '.length));
}
