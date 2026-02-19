import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ReactNode } from "react";

export const metadata = {
  title: "Make Lots",
  description: "Empowering Small Businesses",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        className="
          flex flex-col min-h-screen
          bg-linear-to-b from-white via-purple-50 to-pink-50
          text-gray-800 antialiased
        "
      >
        <Header />

        {/* Main Content Wrapper */}
        <main className="flex-1 w-full">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
