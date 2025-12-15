"use client";
import { Button } from "@/primitives/button";
import {
  FileStack,
  Heart,
  Home,
  IndianRupee,
  LogOut,
  MapPinHouse,
  ShoppingCart,
  UserPen,
} from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
const Sidebar = () => {
  const { data: session } = useSession();
  const pathname = usePathname();
  console.log(pathname);
  return (
    <div className="flex min-w-50 flex-col justify-between rounded-md bg-accent p-4">
      <div>
        <Link href="/" className="max-md:ml-auto">
          <div className="flex items-center gap-2 pt-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-700 bg-background p-2">
              <span>&#9650;</span>
            </div>
            <h1 className="font-semibold text-foreground text-sm">ABT STORE</h1>
          </div>
        </Link>
      </div>
      <ul className="flex flex-col *:flex *:gap-2 *:py-4 *:font-semibold">
        <Link href={"/"} className={"hover:text-blue-800"}>
          <Home />
          Home
        </Link>
        <Link
          href={"/dashboard"}
          className={`${pathname === "/dashboard" ? "text-blue-800" : "hover:text-blue-800"}`}
        >
          <UserPen />
          My Profile
        </Link>
        <Link
          href={"/dashboard/order-history"}
          className={`${pathname === "/dashboard/order-history" ? "text-blue-800" : "hover:text-blue-800"}`}
        >
          <FileStack />
          Order History
        </Link>
        <Link
          href={"/dashboard/payment-details"}
          className={`${pathname === "/dashboard/payment-details" ? "text-blue-800" : "hover:text-blue-800"}`}
        >
          <IndianRupee />
          Payment Details
        </Link>
        <Link
          href={"/dashboard/address-details"}
          className={`${pathname === "/dashboard/address-details" ? "text-blue-800" : "hover:text-blue-800"}`}
        >
          <MapPinHouse />
          Address Details
        </Link>
        <Link href={"/dashboard"} className={"hover:text-blue-800"}>
          <ShoppingCart />
          My Cart
        </Link>
        <Link href={"/wishlist"} className={"hover:text-blue-800"}>
          <Heart />
          My Wishlist
        </Link>
      </ul>
      <div>
        {session && (
          <div>
            <Button variant={"destructive"} onClick={() => signOut()}>
              <LogOut /> Logout
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
