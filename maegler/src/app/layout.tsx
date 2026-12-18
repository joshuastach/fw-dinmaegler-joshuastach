

import type { Metadata } from "next";
import Link from "next/link";
// import { Geist, Geist_Mono } from "next/font/google";
import { cookieGet } from "./cookies/action";
import "./globals.css";
import "./layout.css";
export const metadata: Metadata = {
  title: "Maegler website",
  description: "Maegler website her til at uhhh serve",
};

export default function RootLayout({ children }: LayoutProps<"/">,) {

  cookieGet();
  return (
    <html
      lang="da"
      className={`h-full antialiased`}>
      <body className="min-h-full">
        <header>
          <div className="bg-blue-500 min-h-10 flex">
            <div className="container mx-auto mt-auto mb-auto flex">
              <div className="flex">
                <span className="info__plane">
                  <img src="/paper-plane (1) 1.svg" alt="plane icon" className="icon-layout" />
                </span>
                <p className="info__mail white">
                  4000@dinmaegler.com
                </p>
              </div>
              <div className="flex">
                <span className="info__phone">
                  <img src="/call 1.svg" alt="phone icon" className="icon-layout" />
                </span>
                <p className="info__number white">
                  +45 7070 4000
                </p>
              </div>
              <div className="ml-auto flex">
                <span className="login__icon">
                  <img src="/user (4) 1.svg" alt="Log ind icon" />
                </span>
                <p>
                  <Link href="/bruger/login"><span className="white">Log ind</span></Link>
                </p>
              </div>
            </div>
          </div>
          <div className="container mx-auto flex justify-between h-10">
            <div className="flex">
              <img src="/Din maegler.svg" alt="logo af 'Din maegler'" className="flex" />
            </div>
            <nav className="">
              <ul className="flex">
                <li><Link href="/bolig"><span>boliger til salg</span></Link></li>
                <li><Link href="/maeglere"><span>mæglere</span></Link></li>
                <li><Link href="/favorit"><span>mine favoritter</span></Link></li>
                <li><Link href="/kontakt"><span>kontakt os</span></Link></li>
              </ul>
            </nav>
          </div>
        </header>
        {children}
        <footer></footer>
      </body>
    </html>
  );
}
