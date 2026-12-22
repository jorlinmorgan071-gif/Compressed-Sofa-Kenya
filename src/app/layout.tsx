import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Compressed Sofa Kenya — Luxury Comfort, Delivered Compact",
  description:
    "Premium vacuum-compressed sofas from Store #7, Lumbumba Road, Likoni, Mombasa. Watch every design expand in real time, configure size & fabric, and order on WhatsApp. Delivery across Mombasa and countrywide.",
  keywords: [
    "compressed sofa Kenya",
    "vacuum sealed sofa Mombasa",
    "sofa Likoni",
    "L-shape sofa Mombasa",
    "furniture Kenya",
  ],
  openGraph: {
    title: "Compressed Sofa Kenya — Luxury Comfort, Delivered Compact",
    description:
      "Vacuum-sealed luxury sofas from Store #7, Lumbumba Road, Likoni. Watch them expand in real time and order on WhatsApp.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0C0D10",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-canvas text-alabaster">
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "#1A1D24",
              border: "1px solid rgba(218, 185, 130, 0.28)",
              color: "#F7F5F0",
              fontFamily: "var(--font-jakarta), system-ui, sans-serif",
            },
          }}
        />
      </body>
    </html>
  );
}
