import "@/styles/globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Property Pulse",
  description: "Discover Your Dream Property with Property Pulse",
  keywords:
    "real estate, property listings, homes for sale, apartments, property search, real estate market, property investment, home buying, property rental",
};
const MainLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body>
        <div>{children}</div>
      </body>
    </html>
  );
};

export default MainLayout;
