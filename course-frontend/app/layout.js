import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Providers from "./providers";
import "./globals.css";

export const metadata = {
  title: "Course Management",
  description: "M.SW322 Вэб систем ба технологи: University Course Management",
};

// root layout bol server component. Header (client), Sidebar (server) hoyriig holij ashiglaj baina
export default function RootLayout({ children }) {
  return (
    <html lang="mn">
      <body>
        <Providers>
          <Header />
          <div className="layout">
            <Sidebar />
            <main>{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
