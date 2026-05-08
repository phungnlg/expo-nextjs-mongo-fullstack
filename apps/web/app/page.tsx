export default function Home() {
  return (
    <main style={{ padding: 32, fontFamily: 'system-ui' }}>
      <h1>expo-nextjs-mongo-fullstack</h1>
      <p>Next.js 15 (App Router) + MongoDB + Postgres + shared zod core.</p>
      <ul>
        <li>POST /api/auth/login (Postgres + bcrypt + JWT)</li>
        <li>GET / POST /api/notes (Mongo)</li>
        <li>GET /api/feed (Mongo activity)</li>
      </ul>
      <p>Mobile client: see <code>apps/mobile</code>.</p>
    </main>
  );
}
