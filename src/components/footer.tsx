"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FootNavBar } from "./foot-navbar";

export const Footer = () => {
  const pathname = usePathname();
  if (
    pathname === "/signup" ||
    pathname === "/login" ||
    pathname === "/forgot-password" ||
    pathname.startsWith("/dashboard") ||
    pathname === "/reset-password" ||
    pathname === "/verify-otp"
  ) {
    return null;
  }
  return (
    <>
      <FootNavBar/>
      <div className="flex w-full flex-col items-center border-neutral-200 border-t bg-accent px-4 py-6 text-foreground md:flex-row dark:border-neutral-700">
        <div className="ml-20">
          <p className="text-center text-neutral-500 text-sm dark:text-neutral-400">
            <span className="mr-2">&#169;</span>2023-2025 ABT, Inc. All rights
            reserved.
          </p>
        </div>
        <hr className="mx-4 hidden h-4 w-[1px] border-neutral-400 border-l md:inline-block" />
        <Link href="#">
          <p className="text-center text-neutral-500 text-sm dark:text-neutral-400">
            View the source
          </p>
        </Link>
        <Link href="#" className="mr-20 md:ml-auto">
          <p className="text-center font-semibold text-neutral-700 text-sm dark:text-neutral-200">
            Created by <span>&#9650;</span> Vercel
          </p>
        </Link>
      </div>
    </>
  );
};
