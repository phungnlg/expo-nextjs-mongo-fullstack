import { NextRequest, NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import { NoteInput } from '@core/core';
import { mongoDb } from '../../../src/lib/mongo';
import { requireUser } from '../../../src/lib/auth';

export async function GET(req: NextRequest) {
  let user;
  try {
    user = requireUser(req);
  } catch {
    return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }

  const db = await mongoDb();
  const items = await db.collection('notes').find({ userId: user.userId }).sort({ updatedAt: -1 }).limit(100).toArray();
  return NextResponse.json({
    ok: true,
    data: items.map((n) => ({ ...n, _id: String(n._id) })),
  });
}

export async function POST(req: NextRequest) {
  let user;
  try {
    user = requireUser(req);
  } catch {
    return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }

  const parsed = NoteInput.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'invalid_input', details: parsed.error.flatten() }, { status: 400 });
  }

  const db = await mongoDb();
  const now = new Date().toISOString();
  const doc = { ...parsed.data, userId: user.userId, createdAt: now, updatedAt: now };
  const result = await db.collection('notes').insertOne(doc);
  await db.collection('activity').insertOne({
    userId: user.userId,
    type: 'note_created',
    ref: String(result.insertedId),
    createdAt: now,
  });

  return NextResponse.json({
    ok: true,
    data: { ...doc, _id: String(result.insertedId) },
  });
}
