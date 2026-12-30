import "./globals.css";
import { SessionProvider } from "next-auth/react";

export const metadata = {
  title: "CareMatch Romania",
  description: "Home care matching for Romanian families",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
