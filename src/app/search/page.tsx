import { Suspense } from "react";
import { Allpage } from "./allpage";

const Page = () => {
  function SearchBarFallback() {
    return <>placeholder</>;
  }
  return (
    <div className="w-full">
      <Suspense fallback={<SearchBarFallback />}>
        <Allpage />
      </Suspense>
    </div>
  );
};

export default Page;
