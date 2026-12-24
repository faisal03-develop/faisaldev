import Link from "next/link";
import { Footer, Header } from "@/components/chrome";

export default function NotFound() {
  return (
    <div className="full">
      <Header />
      <section className="wrap title">
        <h1>This page does not exist</h1>
        <p>The address may have changed, or the link may be wrong.</p>
        <p className="actions"><Link className="btn" href="/">Go to the home page</Link></p>
      </section>
      <Footer />
    </div>
  );
}
