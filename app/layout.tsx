import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "Nofal Raheem Butt | Full-Stack Developer Portfolio",
  description:
    "Nofal Raheem Butt — Full-Stack Software Engineer specializing in MERN, .NET Core, Next.js, SQL, and AI & Cloud integrations. Building scalable, intelligent applications.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Navigation />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
