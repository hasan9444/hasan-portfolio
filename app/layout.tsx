import type { Metadata } from "next";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "@fontsource/jetbrains-mono/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hasan Ahmed | Senior Platform Consultant",
  description: "Hasan Ahmed is a senior platform consultant and software engineer specializing in Salesforce, cloud integrations, and enterprise systems.",
  openGraph: {
    title: "Hasan Ahmed | Senior Platform Consultant",
    description: "Salesforce specialist, software engineer, and cloud integration consultant based in Karachi, Pakistan.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
