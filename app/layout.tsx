// app/layout.tsx
import "./globals.css";
import { Inter } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "TinyLink - URL Shortener",
  description:
    "Shorten your URLs with TinyLink - Fast, reliable, and beautiful URL shortener",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex flex-col overflow-hidden`}
      >
        <Header />
        <main className="flex-1 px-4 py-8 overflow-y-auto">{children}</main>
        <Footer />
        <ToastContainer
          position="top-right"
          autoClose={4000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          style={{
            fontSize: "14px",
          }}
        />
      </body>
    </html>
  );
}
