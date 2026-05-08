import { z } from 'zod';

export const LoginInput = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(72),
});
export type LoginInput = z.infer<typeof LoginInput>;

export const NoteInput = z.object({
  title: z.string().min(1).max(200),
  body: z.string().min(1).max(20_000),
  tags: z.array(z.string()).max(20).default([]),
});
export type NoteInput = z.infer<typeof NoteInput>;

export const Note = NoteInput.extend({
  _id: z.string(),
  userId: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type Note = z.infer<typeof Note>;

export const ActivityEvent = z.object({
  _id: z.string(),
  userId: z.string(),
  type: z.enum(['note_created', 'note_updated', 'note_deleted', 'login']),
  ref: z.string().optional(),
  createdAt: z.string(),
});
export type ActivityEvent = z.infer<typeof ActivityEvent>;
