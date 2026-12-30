import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="container">
      <header className="page-head">
        <h1>Page not found</h1>
        <p>This page does not exist, or its file was moved.</p>
        <Link href="/">Back to home</Link>
      </header>
    </main>
  );
}
