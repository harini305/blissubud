import Link from 'next/link';
export default function NotFound() {
  return (
    <main className="nf">
      <img src="/img/logo-mark.webp" alt="Bliss Ubud Spa Resort" width="246" height="176" />
      <h1>This path leads back to the rice fields</h1>
      <p>The page you were looking for isn't here.</p>
      <Link href="/" prefetch={false} className="btn">Back to Bliss Ubud</Link>
    </main>
  );
}
