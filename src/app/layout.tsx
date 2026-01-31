import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "The Dog Formula | DNA-Powered Supplements for Dogs",
  description:
    "Personalized supplement protocols based on your dog's genetic markers. Upload Embark or Wisdom Panel results and get targeted interventions backed by peer-reviewed research.",
  keywords: [
    "dog supplements",
    "DNA dog supplements",
    "personalized dog nutrition",
    "Embark supplements",
    "genetic dog health",
    "canine genetics",
  ],
  openGraph: {
    title: "The Dog Formula | DNA-Powered Supplements for Dogs",
    description:
      "Personalized supplement protocols based on your dog's genetic markers. Research-backed interventions for genetic health risks.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@500,700,900&f[]=general-sans@400,500&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <style
          dangerouslySetInnerHTML={{
            __html: `
              :root {
                --font-satoshi: 'Satoshi', system-ui, sans-serif;
                --font-general-sans: 'General Sans', system-ui, sans-serif;
              }
            `,
          }}
        />
      </head>
      <body className="font-body flex min-h-screen flex-col bg-cream text-charcoal antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
