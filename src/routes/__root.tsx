import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { Footer } from "../components/site/footer";
import { Header } from "../components/site/header";
import { pageHead } from "../data/site";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

const button = "inline-flex min-h-11 items-center border border-foreground px-5 text-sm hover:bg-accent";

function NotFoundComponent() {
  return (
    <div className="shell py-32">
      <p className="eyebrow text-muted-foreground">404</p>
      <h1 className="mt-4 text-5xl">Không tìm thấy trang này</h1>
      <p className="mt-4 text-muted-foreground">Liên kết có thể đã đổi hoặc không tồn tại.</p>
      <Link to="/" className={`mt-8 ${button}`}>
        Về trang chủ
      </Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="shell py-32">
      <h1 className="text-4xl">Trang chưa tải được</h1>
      <p className="mt-4 text-muted-foreground">Đã có lỗi xảy ra. Bạn có thể thử lại.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            void router.invalidate();
            reset();
          }}
          className={button}
        >
          Thử lại
        </button>
        <a href="/" className={button}>
          Về trang chủ
        </a>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => {
    const base = pageHead(
      "My Digital Portfolio — Trịnh Thị Thùy Linh",
      "A Journey of Learning: bài tập, dự án và phản tư về kỹ năng số của Trịnh Thị Thùy Linh.",
    );
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "author", content: "Trịnh Thị Thùy Linh" },
        ...base.meta,
      ],
      links: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400..700;1,400..500&display=swap",
        },
        { rel: "stylesheet", href: appCss },
        { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:border focus:border-foreground focus:bg-background focus:px-4 focus:py-2 focus:text-sm"
      >
        Chuyển tới nội dung chính
      </a>
      <Header />
      <main id="main-content">
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </main>
      <Footer />
    </QueryClientProvider>
  );
}
