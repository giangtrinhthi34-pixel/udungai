import { Link } from "@tanstack/react-router";

import { PortfolioPdfLink } from "@/components/site/pdf-link";
import { nav, owner } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t print:hidden md:mt-36">
      <div className="shell grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="font-serif text-3xl leading-tight md:text-4xl">
            A Journey <em>of</em> Learning
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            {owner.name} · {owner.faculty}, {owner.school}
          </p>
        </div>
        <nav aria-label="Điều hướng cuối trang" className="flex flex-col gap-2 text-sm md:col-span-3">
          {nav.map((item) => (
            <Link key={item.to} to={item.to} className="w-fit hover:underline">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="space-y-3 text-sm md:col-span-3">
          <PortfolioPdfLink className="inline-block underline underline-offset-4 hover:text-primary" />
          <p className="text-muted-foreground">Digital Skills · Learning · Creativity</p>
        </div>
      </div>
    </footer>
  );
}
