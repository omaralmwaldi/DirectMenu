import type { ReactNode } from "react";

export const metadata = {
  title: "DirectMenu Dashboard",
  description: "Restaurant staff dashboard",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
