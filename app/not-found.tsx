import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-wide flex flex-col items-center py-32 text-center">
      <span className="eyebrow">404</span>
      <h1 className="mt-3">This dish isn't on the menu.</h1>
      <p className="mt-4 max-w-md text-charcoal/70">
        The page you're looking for doesn't exist. Head back to the kitchen or
        browse the menu.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn-primary">
          Go home
        </Link>
        <Link href="/menu" className="btn-secondary">
          View menu
        </Link>
      </div>
    </section>
  );
}
