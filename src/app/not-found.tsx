import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x section-y text-center">
      <p className="font-display text-7xl font-bold text-sage-300">404</p>
      <h1 className="font-display mt-4 text-3xl font-semibold text-ink-900">Page not found / पृष्ठ सापडले नाही</h1>
      <p className="mt-3 text-ink-700/80">The page you are looking for does not exist. / आपण शोधत असलेले पृष्ठ अस्तित्वात नाही.</p>
      <Link href="/" className="btn-primary mt-8">Home / मुख्यपृष्ठ</Link>
    </section>
  );
}
