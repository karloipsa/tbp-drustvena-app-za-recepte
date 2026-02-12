import TemePonudnik from "../../context/Teme";
import GornjaNavigacija from "../../komponente/izgled/GornjaNavigacija";
import BocnaNavigacija from "../../komponente/izgled/BocnaNavigacija";
import "../globals.css";
import { Toaster } from "@/components/ui/sonner";

export const metadata = {
  title: "Foodie FOI - Aplikacija",
  description: "Tvoja društvena mreža za recepte",
};

export default function RootLayout({ children }) {
  return (
    <html lang="hr" suppressHydrationWarning>
      <body className="bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300 overflow-hidden">
        <TemePonudnik
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="h-screen grid grid-rows-[auto_1fr] sm:grid-cols-[200px_1fr] sm:grid-rows-[auto_1fr] relative">
            {/* Gornja navigacija preko cijele širine, fiksna na vrhu */}
            <div className="col-span-full sticky top-0 z-10">
              <GornjaNavigacija />
            </div>

            {/* Bočna navigacija ispod headera, fiksna */}
            <div className="hidden sm:block row-start-2 col-start-1 h-full sticky top-16 z-10">
              <BocnaNavigacija />
            </div>

            {/* Glavni sadržaj: scrollable unutar ovog kontejnera */}
            <main className="row-start-2 col-span-full sm:col-start-2 sm:col-span-1 h-full overflow-y-auto p-6 bg-[var(--background)] z-0">
              {children}
            </main>
          </div>

          {/* Toaster notifikacije */}
          <Toaster />
        </TemePonudnik>
      </body>
    </html>
  );
}
