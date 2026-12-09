import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SAWT AI | موظفك الصوتي الذكي",
  description: "منصة موظفين صوتيين بالذكاء الاصطناعي للشركات والعيادات في العالم العربي."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}