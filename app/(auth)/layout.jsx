import TemePonudnik from "../../context/Teme";
import PreklopnikTeme from "../../komponente/provideri/PreklopnikTeme";
import "../globals.css";

export const metadata = {
  title: "Foodie FOI - Autentikacija",
  description: "Prijava i registracija korisnika",
};

export default function AuthLayout({ children }) {
  return (
    <html lang="hr" suppressHydrationWarning>
      <body className="h-screen w-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
        <TemePonudnik
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex items-center justify-center h-full w-full px-4">
            <div className="absolute top-4 right-4 z-10">
              <PreklopnikTeme />
            </div>
            {children}
          </div>
        </TemePonudnik>
      </body>
    </html>
  );
}
