import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function LocaleNotFound() {
  return (
    <section className="py-20">
      <Container size="narrow" className="text-center flex flex-col items-center gap-4">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-ek-red">404</span>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-ek-ink">
          Page Not Found / पृष्ठ फेला परेन
        </h1>
        <p className="text-sm sm:text-base text-ek-muted">
          The story or section you are looking for may have moved or is not available yet.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/en">
            <Button variant="primary">English Home</Button>
          </Link>
          <Link href="/np">
            <Button variant="outline">नेपाली गृहपृष्ठ</Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
