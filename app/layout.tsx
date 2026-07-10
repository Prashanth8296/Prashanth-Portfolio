import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll/>

        {children}
      </body>
    </html>
  );
}