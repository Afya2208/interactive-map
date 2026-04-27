import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./floor-styles.module.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Квиз",
  description: "Квиз для школьников",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <div className="menu">
          <h1>Квиз для школьников</h1>
          <p>Описание</p>
        </div>
        {children}
      </body>
    </html>
  );
}
