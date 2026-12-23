import type { Metadata } from "next";
import "./globals.css";
import { PropsWithChildren } from "react";

export const metadata: Metadata = {
  title: "Little List - A little focus, a lot of possibility",
  description: "To-do app.",
};

const RootLayout = ({ children }: PropsWithChildren) => {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-full flex flex-col bg-[#eaf0eb] font-[Arial,Helvetica,sans-serif] text-[#213d35]">{children}</body>
    </html>
  );
};

export default RootLayout;
