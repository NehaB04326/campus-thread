import { Geist, Geist_Mono, Nunito_Sans, Noto_Sans } from "next/font/google"
import { Metadata } from "next"

import "./globals.css" 
import { ThemeProvider } from "@/components/theme-provider"
import { QueryProvider } from "@/components/providers/query-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const notoSansHeading = Noto_Sans({subsets:['latin'],variable:'--font-heading'});

const nunitoSans = Nunito_Sans({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://campusthreadd.vercel.app"),
  title: {
    template: "%s | CampusThread",
    default: "CampusThread - Your Institutional Alumni Network",
  },
  description: "Connect, engage, and grow with your college community. CampusThread is the official platform for students and alumni networking.",
  openGraph: {
    title: "CampusThread - Your Institutional Alumni Network",
    description: "Connect, engage, and grow with your college community.",
    url: "https://campusthreadd.vercel.app",
    siteName: "CampusThread",
    images: [
      {
        url: "/Logo.png",
        width: 1200,
        height: 630,
        alt: "CampusThread Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CampusThread - Your Institutional Alumni Network",
    description: "Connect, engage, and grow with your college community.",
    images: ["/Logo.png"],
  },
  icons: {
    icon: "/Logo.png",
    apple: "/Logo.png",
  },
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", nunitoSans.variable, notoSansHeading.variable)}
    >
      <body>
        <QueryProvider>
          <ThemeProvider>
            <TooltipProvider>
              {children}
            </TooltipProvider>
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  )
}
