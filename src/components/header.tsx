"use client";
import { Button } from "@/primitives/button";
import { DataContext } from "@/providers/context-api";
import { Heart, Menu, Search, ShoppingCart } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useContext, useState } from "react";
import { CartCards } from "./cart-cards";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";

export const Header = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { cartItem, wishCount, cartCount } = useContext(DataContext);
  const [searchquery, setSearchquery] = useState("");
  const { data: session } = useSession();

  const showEmpty = cartItem === null || cartItem.length === 0;

  const slugify = (text: string) =>
    text
      .toLowerCase()
      .replace(/'/g, "")
      .replace(/\s+/g, "-")
      .replace(/[^\w\-]+/g, "")
      .replace(/\-\-+/g, "-")
      .replace(/^-+/, "")
      .replace(/-+$/, "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchquery.trim()) return;
    router.push(`/search/${slugify(searchquery)}`);
  };

  if (
    pathname === "/signup" ||
    pathname === "/login" ||
    pathname === "/verify-otp" ||
    pathname === "/forgot-password" ||
    pathname.startsWith("/dashboard") ||
    pathname === "/reset-password"
  ) {
    return null;
  }

  return (
    <header className="bg-accent text-foreground shadow-md">
      <nav className="px-4 py-2">
        <ul className="flex items-center gap-4">
          <Sheet>
            <SheetTrigger className="md:hidden">
              <div className="px-2 pt-2">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-foreground text-foreground">
                  <Menu/>
                </div>
              </div>
            </SheetTrigger>
            <SheetContent side="left" className="w-full">
              <SheetHeader>
                <SheetTitle className="hidden">My Cart</SheetTitle>
                <div className="mt-10">
                  <div className="items-center rounded-full border px-4 py-2 md:flex">
                    <form
                      className="flex w-full items-center"
                      onSubmit={handleSubmit}
                    >
                      <input
                        type="text"
                        value={searchquery}
                        onChange={(e) => setSearchquery(e.target.value)}
                        placeholder="Search for Products..."
                        className="w-full text-neutral-500 outline-none"
                      />
                      <button type="submit">
                        <Search />
                      </button>
                    </form>
                  </div>
                  <div className="mt-10 flex flex-col gap-6 *:text-neutral-500 *:hover:cursor-pointer *:hover:text-foreground">
                    <Link href="/search">All</Link>
                    <Link href="/search/shirt">Shirt</Link>
                    <Link href="/search/electronics">Electronics</Link>
                  </div>
                </div>
              </SheetHeader>
            </SheetContent>
          </Sheet>

          <Link href="/" className="max-md:ml-auto">
            <div className="flex items-center gap-2 pt-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-700 bg-background p-2">
                <span>&#9650;</span>
              </div>
              <h1 className="font-semibold text-foreground text-sm">
                VERCEL STORE
              </h1>
            </div>
          </Link>

          <div className="hidden items-center gap-6 *:text-neutral-500 *:hover:cursor-pointer *:hover:text-foreground md:flex">
            <Link href="/search">All</Link>
            <Link href="/search/shirt">Shirt</Link>
            <Link href="/search/electronics">Electronics</Link>
          </div>

          <div className="ml-auto hidden w-1/3 items-center rounded-xl border px-4 py-2 md:flex">
            <form className="flex w-full items-center" onSubmit={handleSubmit}>
              <input
                type="text"
                value={searchquery}
                onChange={(e) => setSearchquery(e.target.value)}
                placeholder="Search for Products..."
                className="w-full text-neutral-500 outline-none"
              />
              <button type="submit">
                <Search />
              </button>
            </form>
          </div>

          <div className="ml-auto flex items-center">
            <Link href="/wishlist">
              <div className="relative px-2 pt-2">
                <div className="absolute top-0 right-0 z-10 rounded-4xl bg-pink-700 px-1 text-white">
                  {wishCount}
                </div>
                <button
                  type="button"
                  className="relative flex h-8 w-8 items-center justify-center rounded-md border border-black text-black dark:border-white dark:text-white"
                >
                  <Heart />
                </button>
              </div>
            </Link>

            <Sheet>
              <SheetTrigger>
                <div className="relative px-2 pt-2">
                  <div className="absolute top-0 right-0 z-10 rounded-4xl bg-blue-700 px-[3px] text-white">
                    {cartCount}
                  </div>
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-md border border-foreground text-foreground">
                    <ShoppingCart />
                  </div>
                </div>
              </SheetTrigger>
              <SheetContent className="max-sm:w-full">
                <SheetHeader>
                  <SheetTitle>My Cart</SheetTitle>
                  {showEmpty ? (
                    <div className="mt-20 flex flex-col items-center justify-center gap-4 font-bold text-3xl">
                      <ShoppingCart size={48} />
                      <div>Your Cart is Empty</div>
                    </div>
                  ) : (
                    <div className="mt-20 flex flex-col items-center justify-center gap-4 font-bold text-black dark:text-white">
                      <ul>
                        {cartItem.map((item) => (
                          <li className="w-full" key={item.id}>
                            <CartCards obj={item} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </SheetHeader>
              </SheetContent>
            </Sheet>
          </div>
          {session ? (
            <div>
              <Button variant={"destructive"} onClick={() => signOut()}>
                Logout
              </Button>
            </div>
          ) : (
            <Button>
              <Link href="/login">Login</Link>
            </Button>
          )}
        </ul>
      </nav>
    </header>
  );
};
