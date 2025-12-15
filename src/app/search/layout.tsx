import { Sort } from "./[slug]/sortby";
import { Collections } from "./collections";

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
