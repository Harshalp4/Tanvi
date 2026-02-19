import "./globals.css";

export const metadata = {
  title: "Tanvi Engineering Infra Pvt Ltd",
  description: "Engineering and Infrastructure Solutions",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
