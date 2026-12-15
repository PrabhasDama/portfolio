import { PageTransition } from "@/components/ui/page-transition";
import Link from "next/link";

export default function NotFound() {
  return (
    <PageTransition>
      <main id="main" className="page">
        <header className="page-header not-found">
          <p className="not-found-code" aria-hidden="true">
            404
          </p>
          <h1>Nothing at this address</h1>
          <p className="page-lede">
            It may have moved, or I haven’t made it yet.{" "}
            <Link href="/">Go to the homepage</Link>.
          </p>
        </header>
      </main>
    </PageTransition>
  );
}
