import { Collections } from "./collections";
import { Sort } from "./sortby";

const layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className="flex min-h-screen justify-between bg-accent">
      <Collections />
      {children}
      <Sort />
    </div>
  );
};

export default layout;
