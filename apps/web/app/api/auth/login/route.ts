import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { LoginInput } from '@core/core';
import { prisma } from '../../../../src/lib/prisma';
import { sign } from '../../../../src/lib/auth';

export async function POST(req: NextRequest) {
  const parsed = LoginInput.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'invalid_input', details: parsed.error.flatten() }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (!user) return NextResponse.json({ ok: false, error: 'invalid_credentials' }, { status: 401 });

  const ok = await bcrypt.compare(parsed.data.password, user.passwordHash);
  if (!ok) return NextResponse.json({ ok: false, error: 'invalid_credentials' }, { status: 401 });

  const token = sign({ userId: user.id, email: user.email });
  return NextResponse.json({ ok: true, data: { userId: user.id, email: user.email, token } });
}
