import { Link, Route, Routes } from 'react-router-dom';
import Home from '../Pages/Home';

function UnavailablePage({ title, message }) {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-7xl items-center px-5 py-16 sm:px-8">
      <div className="flex max-w-xl flex-col items-start gap-5">
        <h1 className="text-4xl font-semibold text-neutral-100">{title}</h1>
        <p className="text-base leading-relaxed text-neutral-400">{message}</p>
        <Link to="/" className="rounded border border-neutral-600 px-5 py-3 text-sm font-medium text-neutral-100 hover:border-emerald-400">Back to home</Link>
      </div>
    </main>
  );
}

export default function Routing() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/courses" element={<UnavailablePage title="Courses" message="Course information is not available yet. Please check back later." />} />
      <Route path="/cohort" element={<UnavailablePage title="Cohort 2.0" message="Cohort information is not available yet. Please check back later." />} />
      <Route path="/callback" element={<UnavailablePage title="Request a callback" message="Callback requests are not available yet. Please check back later." />} />
      <Route path="/signin" element={<UnavailablePage title="Sign in" message="Sign in is not available yet. Please check back later." />} />
      <Route path="*" element={<UnavailablePage title="Page not found" message="The page you are looking for does not exist." />} />
    </Routes>
  );
}
