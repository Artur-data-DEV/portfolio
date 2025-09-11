import "./globals.css";
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import ThemeProvider from "@/providers/theme-provider";
import CustomLayout from "@/components/customLayout";
import TransitionProvider from "@/providers/transition-provider";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Artur Campos | Fullstack Developer",
  description:
    "Artur Campos, um desenvolvedor web fullstack apaixonado por inovação e novos desafios de tecnologia! Portfólio e currículo online.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className="overflow-x-hidden ">
      <body className={`${montserrat.variable} font-sans`}>
        <ThemeProvider
          attribute="data-theme"
          data-testid="theme-provider"
          defaultTheme="light"
          enableSystem
          enableColorScheme
          themes={[
            "light",
            "dark",
            "blue",
            "red",
            "orange",
            "green",
            "purple",
            "teal",
            "rose",
            "amber",
          ]}
        >
          <CustomLayout>
            <TransitionProvider data-testid="transition-provider">
              {children}
            </TransitionProvider>
          </CustomLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}
