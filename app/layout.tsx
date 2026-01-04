import "./globals.css";

export const metadata = {
  title: "Apex By Akash",
  description: "Premium Virtual Assistant Services",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}

