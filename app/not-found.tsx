import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-32">
      <div className="container-site flex flex-col items-start gap-5">
        <p className="eyebrow">404</p>
        <h1 className="h2">This page isn&apos;t here</h1>
        <p className="text-soft">The link may be old. Try the homepage or get in touch.</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">Go to homepage</Link>
          <Link href="/contact" className="btn-ghost">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
