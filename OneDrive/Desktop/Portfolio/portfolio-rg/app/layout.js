import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import Nav from "./components/nav";
import { site } from "./lib/site";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", weight: ["500", "700", "800"] });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: `${site.name} – Portfolio`,
  description: "Personal portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fil" className={`${display.variable} ${body.variable}`}>
      <body>
        <div className="wrap">
          <Nav />
          {children}
          <footer>© 2026 {site.name}</footer>
        </div>
      </body>
    </html>
  );
}