import { Sansita_Swashed, Poppins, Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { Analytics } from "@vercel/analytics/next";

const sansita = Sansita_Swashed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sansita",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Delicious Cafe | Bakery & Cafe",
  description: "Sweet Treats, Perfect Eats",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${sansita.variable} ${poppins.variable} ${inter.variable} font-body`}
      >
        <AuthProvider>
          <CartProvider>{children}</CartProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  );
}
