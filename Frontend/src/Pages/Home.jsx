import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-7xl items-center px-5 py-20 sm:px-8">
      <div className="flex max-w-3xl flex-col items-start gap-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">Sheryians coding school</p>
        <h1 className="text-balance text-5xl font-semibold leading-tight text-neutral-100 sm:text-7xl">Learn to code.<br />Build what matters.</h1>
        <p className="max-w-xl text-lg leading-relaxed text-neutral-400">Explore coding education with Sheryians. Our course and account pages are currently being prepared.</p>
        <Link to="/courses" className="rounded bg-emerald-400 px-6 py-3 font-semibold text-neutral-950 hover:bg-emerald-300">Explore courses</Link>
      </div>
    </main>
  );
}
