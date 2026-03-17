import { Funnel_Sans } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";

const funnelSans = Funnel_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
})

export const metadata = {
  title: "JRINK Orange | From Fruit to Fuel",
  description: "A single orange. Pure energy waiting to be unleashed.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased dark no-scrollbar", funnelSans.variable, "font-sans")}
    >
      <body className="no-scrollbar">
        <ThemeProvider defaultTheme="dark" attribute="class" forcedTheme="dark">
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
