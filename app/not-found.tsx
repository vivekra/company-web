import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-bg py-24">
      <div className="container max-w-xl text-center">
        <p className="font-display text-[64px] font-extrabold text-brand">404</p>
        <h1 className="mt-2 font-display text-[30px] font-extrabold">We couldn't find that page</h1>
        <p className="mt-3 text-dim">It may have moved when we rebuilt the website. Try one of these instead.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/programmes" className="btn btn-primary">Programmes</Link>
          <Link href="/admissions" className="btn btn-ghost">Book a consultation</Link>
          <Link href="/" className="btn btn-ghost">Home</Link>
        </div>
      </div>
    </section>
  );
}
