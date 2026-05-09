import "./globals.css";
export const metadata = {
  title: "Meeting Room Booking",
  description: "Meeting Room Booking System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}