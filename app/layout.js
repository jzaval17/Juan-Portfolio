import Header from "./components/Header";
import MotionEffects from "./components/MotionEffects";
import "./globals.css";
export const metadata = {
  title: "Juan Zavala — IT & Systems",
  description:
    "Juan Zavala, Information Systems Specialist at Kern Medical. IT operations, endpoint support, cloud infrastructure, and hardware and software projects.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <MotionEffects />
        <main id="main" className="container">
          {children}
        </main>
      </body>
    </html>
  );
}
