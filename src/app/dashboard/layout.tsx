import type React from "react";
import Sidebar from "./sidebar";

const DashboardLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div>
      <div className="w-full bg-accent p-10">
        <div className="flex min-h-screen w-full gap-2 bg-background p-2">
          <Sidebar />
          {children}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
