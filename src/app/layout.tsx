import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "@/providers/theme-provider";

export const metadata: Metadata = {
  title: {
    default: "FixMate | Smart Repair Services",
    template: "%s | FixMate",
  },
  description:
    "Find trusted technicians for smartphone, laptop, AC, refrigerator and home appliance repairs with FixMate.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
