import type { Metadata, Viewport } from "next"; // Add Viewport type
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { LanguageProvider } from "@/components/language-provider";
import { AiChat } from "@/components/ai-chat";
import { PwaRegister } from "@/components/pwa-register";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HealthBuddy - Premium Healthcare",
  description: "Advanced healthcare coordination platform",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#2563eb",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          inter.className
        )}
      >
        <LanguageProvider>
          <PwaRegister />
          {children}
          <AiChat />
        </LanguageProvider>
      </body>
    </html>
  );
}
