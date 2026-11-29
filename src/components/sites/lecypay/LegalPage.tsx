import Link from "next/link";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function LegalPage({ title, body }: { title: string; body: string }) {
  return (
    <>
      <Header />
      <main id="topo" className="bg-mist-50">
        <div className="bg-ink-950 pt-[150px] pb-12 text-white lg:pt-[calc(170*var(--fx))] lg:pb-[calc(56*var(--fx))]">
          <div className="lp-container">
            <h1 className="lp-h1">{title}</h1>
          </div>
        </div>
        <div className="lp-container lp-section">
          <p className="lp-lead max-w-3xl text-steel-600">{body}</p>
          <Link href="/" className="lp-btn mt-8 bg-ink-950 text-white hover:bg-ink-800">
            Voltar ao início
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
