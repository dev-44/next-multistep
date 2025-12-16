import StyledComponentsRegistry from "@/lib/registry";
import React from "react";

export const metadata = {
  title: "Sancrisoft Challenge",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
      </body>
    </html>
  );
}
