import "./globals.css";
import { AppliedJobsProvider } from "../context/AppliedJobsContext";
import Navbar from "../components/Navbar";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppliedJobsProvider>
          <Navbar />
          {children}
        </AppliedJobsProvider>
      </body>
    </html>
  );
}
