import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { nav, owner } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-sm print:hidden">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link to="/" className="min-w-0">
          <span className="block truncate font-serif text-lg leading-tight">{owner.name}</span>
          <span className="eyebrow block truncate text-muted-foreground">Digital Portfolio</span>
        </Link>

        <nav aria-label="Điều hướng chính" className="hidden gap-9 md:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="border-b border-transparent py-1 text-sm transition-colors hover:border-foreground"
              activeProps={{ className: "!border-primary font-medium" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            aria-label="Mở menu"
            className="flex size-11 shrink-0 items-center justify-center md:hidden"
          >
            <Menu className="size-5" aria-hidden />
          </SheetTrigger>
          <SheetContent side="right" className="w-[85%] bg-background">
            <SheetTitle className="eyebrow text-muted-foreground">Mục lục</SheetTitle>
            <SheetDescription className="sr-only">Các trang của portfolio</SheetDescription>
            <nav aria-label="Điều hướng di động" className="mt-8 flex flex-col">
              {nav.map((item, index) => (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 border-b py-5 font-serif text-2xl"
                  activeProps={{ className: "text-primary italic" }}
                >
                  <span className="eyebrow not-italic text-muted-foreground">0{index + 1}</span>
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-8 border-t border-foreground/20 pt-5 text-sm">
              <Link
                to="/ban-in"
                onClick={() => setOpen(false)}
                className="underline underline-offset-4 hover:text-primary"
              >
                Bản PDF của portfolio
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
