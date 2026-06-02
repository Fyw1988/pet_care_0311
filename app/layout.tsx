import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "\u722A\u722A\u4E50\u56ED \u00B7 \u5BA0\u7269\u6D17\u62A4",
  description: "\u6210\u90FD\u9AD8\u65B0\u533A\u4E13\u4E1A\u5BA0\u7269\u6D17\u62A4\u54C1\u724C\uFF0C\u5341\u5E74\u5320\u5FC3\uFF0C\u7528\u5FC3\u5B88\u62A4\u6BCF\u4E00\u53EA\u6BDB\u5B69\u5B50\u7684\u5065\u5EB7\u4E0E\u7F8E\u4E3D\u3002",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[--cream] text-[--brown]">{children}</body>
    </html>
  );
}