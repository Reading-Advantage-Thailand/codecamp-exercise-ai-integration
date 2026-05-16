import type { ReactNode } from "react";

export const metadata = {
  title: "AI Chat Exercise",
  description: "Codecamp AI SDK Integration Exercise",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
