import { Inter } from "next/font/google";
import Nav from "./components/nav";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Next.js 14 Crash Course",
  description: "A simple Next.js 14 crash course project",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Nav />
        <div> className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        {/*children} */}
        </div>
      </body>
    </html>
  );
}