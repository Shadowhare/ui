import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ClientLayout from "./ClientLayout";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-headline",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata = {
  title: "Shadowhare — Static Analyzer for Cairo/Starknet Smart Contracts",
  description:
    "71-detector static analyzer for Cairo/Starknet smart contracts. CFG, taint analysis, and call graph engines operating on Sierra IR with human, JSON, and SARIF output.",
};

// Inline script to prevent flash of wrong theme on first paint
const themeScript = `
(function() {
  var t = localStorage.getItem('shadowhare-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', t);
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
