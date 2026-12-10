// TODO Task 3: import localFont from "next/font/local", create the Inter font from
// ./fonts/Inter-Regular.woff2 (display: "swap"), and add its className to <html>.
import "./globals.css";

 
import localFont from "next/font/local";


const inter = localFont({
  src: "./fonts/Inter-Regular.woff2",
  display: "swap",
});

export const metadata = {
  title: "Campus Cafe Menu",
  description: "A simple menu for a campus cafe",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
      <style>{`
        :root {
          --font-inter: ${inter.style.fontFamily};
        }
      `}</style>
    </html>
  );
}