import Navbar from "@/components/navbar/Navbar";
import "./globals.css";
import Footer from "@/components/footer/page";
import { Toaster } from "react-hot-toast";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Toaster />

        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
