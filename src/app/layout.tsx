import type { Metadata } from "next";
import "@/styles/root-layout.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { fonts } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import ClientProvider from "@/providers/client-provider";
import { MyProvider } from "@/providers/context-api";
import QueryProvider from "@/providers/query-provider";
import { ThemeProvider } from "@/providers/theme";

export const metadata: Metadata = {
  title: "ABT | Store",
  description:
    "ABT | Store - An Essential Template to get started with Next.js application with all the essentials included...",
  icons: {
    icon: "favicon.png",
  },
  openGraph: {
    title: "ABT | Store",
    description:
      "ABT | Store - An Essential Template to get started with Next.js application with all the essentials included...",
    url: "https://elementary.vgseven.com",
    siteName: "ABT | Store",
    images: [
      {
        url: "https://odouepjkxheu5esn.public.blob.vercel-storage.com/vgseven/vgseven-banner.png",
        width: 800,
        height: 600,
        alt: "ABT | Store",
      },
      {
        url: "https://odouepjkxheu5esn.public.blob.vercel-storage.com/vgseven/vgseven-banner.png",
        width: 1800,
        height: 1600,
        alt: "ABT | Store",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ABT | Store",
    description:
      "ABT | Store - An Essential Template to get started with Next.js application with all the essentials included...",
    images: [
      "https://odouepjkxheu5esn.public.blob.vercel-storage.com/vgseven/vgseven-banner.png",
    ],
  },
  metadataBase: new URL("https://elementary.vgseven.com"),
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en-US",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        fonts.GeistSans.variable,
        fonts.GeistMono.variable,
        "font-geistSans"
      )}
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <MyProvider>
            <QueryProvider>
              <ClientProvider>
                <Header />
                {children}
                <Footer />
              </ClientProvider>
            </QueryProvider>
          </MyProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
