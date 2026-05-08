import { NextRequest, NextResponse } from 'next/server';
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
  const events = await db
    .collection('activity')
    .find({ userId: user.userId })
    .sort({ createdAt: -1 })
    .limit(50)
    .toArray();

  return NextResponse.json({
    ok: true,
    data: events.map((e) => ({ ...e, _id: String(e._id) })),
  });
}
