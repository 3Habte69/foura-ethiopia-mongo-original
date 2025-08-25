export const dynamic = 'force-static';

export default function AboutPage() {
  return (
    <section className="card">
      <h1 className="text-2xl font-semibold mb-2">About FouraEthiopia</h1>
      <p className="text-slate-700">
        A lightweight starter for university/student tools, deployed on Vercel with a MongoDB backend.
      </p>
      <ul className="list-disc ml-6 mt-4 text-slate-700">
        <li>Next.js App Router</li>
        <li>Tailwind CSS styling</li>
        <li>Serverless API routes (Node.js)</li>
        <li>MongoDB driver (no ORM)</li>
      </ul>
    </section>
  );
}
