import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { Header, Menu } from "@/widgets/header";
import { Footer, Navigate } from "@/widgets/footer";
import ScrollToTop from "@/components/scrollToTop";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "DriveMaster Autoschool - Автошкола в Волгограде",
  description: "Обучаем иновационными методами, к каждому свой подход",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header>
          <Menu/>
        </Header>
        {children}
        <ScrollToTop/>
        <Footer className="mt-20">
          <Navigate/>
        </Footer>
        </body>
    </html>
  );
}
