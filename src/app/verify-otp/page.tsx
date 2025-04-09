import { Verify } from "./verify";

const Page = () => {
  return (
    <div className="flex min-h-screen w-full items-center justify-center">
      <div className="w-[450px] rounded-xl border border-black p-6 shadow-xl">
        <Verify />
      </div>
    </div>
  );
};

export default Page;
