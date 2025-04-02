import Link from "next/link";

export const FootNavBar = () => {
  return (
    <div className="w-full border-neutral-200 border-t px-4 py-10 dark:border-neutral-700">
      <div className="flex w-full flex-col gap-6 text-neutral-200 md:flex-row md:gap-10">
        <div>
          <div className="flex items-center gap-2">
            <div className="ml-11 flex h-8 items-center rounded-md border border-neutral-700 bg-black p-2">
              <span>&#9650;</span>
            </div>
            <h1 className="font-semibold text-neutral-700 text-sm">
              ACME STORE
            </h1>
          </div>
        </div>
        <ul className="flex flex-col text-lg text-neutral-500 md:text-sm dark:text-neutral-400">
          <li className="block p-2 hover:text-neutral-800 hover:underline md:inline dark:hover:text-neutral-200">
            <Link href="/">Home</Link>
          </li>
          <li className="block p-2 hover:text-neutral-800 hover:underline md:inline dark:hover:text-neutral-200">
            <Link href="/about">About</Link>
          </li>
          <li className="block p-2 hover:text-neutral-800 hover:underline md:inline dark:hover:text-neutral-200">
            <Link href="/terms">Terms and Conditions</Link>
          </li>
          <li className="block p-2 hover:text-neutral-800 hover:underline md:inline dark:hover:text-neutral-200">
            <Link href="/shipping">Shipping and Return Policy</Link>
          </li>
          <li className="block p-2 hover:text-neutral-800 hover:underline md:inline dark:hover:text-neutral-200">
            <Link href="/privacy">Privacy Policy</Link>
          </li>
          <li className="block p-2 hover:text-neutral-800 hover:underline md:inline dark:hover:text-neutral-200">
            <Link href="/faq">FAQ</Link>
          </li>
        </ul>
        <div className="font-semibold text-neutral-800 text-sm md:ml-auto">
          <div className="flex h-8 w-[6rem] items-center gap-1 rounded-md border border-neutral-600 bg-white p-2 dark:border-neutral-700 dark:bg-black">
            <span>&#9650;</span>
            <hr className="h-full border-neutral-700 border-r" />
            <span>Deploy</span>
          </div>
        </div>
      </div>
    </div>
  );
};
