import { FC, ReactNode } from "react";
import { Navbar } from "../components";

export const Layout: FC<{ children: ReactNode }> = ({ children }) => (
  <div className="app-shell">
    <Navbar />
    {children}
  </div>
);
