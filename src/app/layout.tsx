import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { LacakDesaProvider } from "@/lib/store";
import { ToastContainer } from "@/components/ui/Toast";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LacakDesa v2.0 — Layanan Administrasi Desa",
  description:
    "Sistem Pengajuan dan Pelacakan Layanan Administrasi Desa Provinsi Lampung. Ajukan surat dari rumah dan lacak status secara transparan.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1E40AF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-[#FEFEFC] text-[#111827] antialiased selection:bg-[#1E40AF]/15 selection:text-[#1E40AF]">
        <LacakDesaProvider>
          {children}
          <ToastContainer />
        </LacakDesaProvider>
      </body>
    </html>
  );
}
