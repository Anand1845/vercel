"use client";
import { DataContext } from "@/providers/context-api";
import { useQuery } from "@tanstack/react-query";
import { Heart, Search, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useContext, useState } from "react";
// import { ToastContainer, toast } from "react-toastify";
import { CartCards } from "./cart-cards";
import { getData } from "./service";
// import { Button, Theme } from "@radix-ui/themes";
interface Rating {
  rate: number;
  count: number;
}

interface Product {
  id: number;
  price: number;
  rating: Rating;
  title: string;
  image: string;
  category: string;
  description: string;
}
export const Header = () => {
  const { cartItem, wishCount, cartCount } = useContext(DataContext);
  const [toggleCart, setToggleCart] = useState(false);
  const [searchquery, setSearchquery] = useState("");
  const { setResult } = useContext(DataContext);
  const router = useRouter();

  function changeToggle() {
    setToggleCart(!toggleCart);
  }

  const showEmpty = cartItem === null || cartItem.length === 0;

  const { data, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: getData,
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error...</div>;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchquery.trim()) return;

    const filtered = data?.filter((product: Product) =>
      product.title.toLowerCase().includes(searchquery.toLowerCase())
    );

    setResult(filtered);
    if (filtered.length === 0) {
      // toast("Product not found");
    }

    router.push("/searchdata");
  };

  return (
    <header className="bg-white shadow-md">
      <nav className="flex w-full items-center justify-between px-4 py-4">
        <ul className="ml-0 hidden items-center gap-6 md:flex">
          <Link href="/">
            <Image
              src="/Adidas.png"
              alt="logo"
              className="h-10 w-10 rounded-2xl"
              width={40}
              height={40}
            />
          </Link>
          <Link
            href="/all"
            className="cursor-pointer text-gray-600 hover:text-black"
          >
            All
          </Link>
          <Link
            href="#"
            className="cursor-pointer text-gray-600 hover:text-black"
          >
            Shirt
          </Link>
          <Link
            href="/electronics"
            className="cursor-pointer text-gray-600 hover:text-black"
          >
            Electronics
          </Link>
        </ul>

        <div className="hidden w-1/3 items-center rounded-full border px-4 py-2 md:flex">
          <form className="flex w-full items-center" onSubmit={handleSubmit}>
            <input
              type="text"
              value={searchquery}
              onChange={(e) => setSearchquery(e.target.value)}
              placeholder="Search for Products..."
              className="w-full text-gray-600 outline-none"
            />
            <button type="submit">
              <Search />
            </button>
          </form>
          {/* <ToastContainer /> */}
        </div>

        <div>
          {/* <Theme style={{ height: "auto", minHeight: "unset" }}>
            <Link href="/signin">
              <Button>Sign in</Button>
            </Link>
          </Theme> */}
        </div>

        <Link href="/wishlist">
          <div className="relative p-2">
            <div className="absolute top-0 right-0 z-10 rounded-4xl bg-pink-700 p-1 text-white">
              {wishCount}
            </div>
            <button
              type="button"
              className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-black border-solid text-black dark:border-white dark:text-white"
            >
              <Heart />
            </button>
          </div>
        </Link>

        <div className="hidden items-center gap-4 md:flex">
          <div className="relative p-2">
            <div className="absolute top-0 right-0 z-10 rounded-4xl bg-blue-700 p-1 text-white">
              {cartCount}
            </div>
            <button
              type="button"
              onClick={changeToggle}
              className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-black border-solid text-black dark:border-white dark:text-white"
            >
              <ShoppingCart className="text-foreground" />
            </button>
          </div>

          {toggleCart && (
            <section className="fixed inset-0 z-50 flex justify-end bg-white bg-opacity-10 text-black dark:bg-black dark:text-white">
              <div className="relative right-0 bottom-0 h-full w-full overflow-y-auto border p-6 sm:w-[400px] dark:border-neutral-700 dark:bg-black">
                <button
                  type="button"
                  onClick={changeToggle}
                  className="cursor-pointer"
                >
                  <span className="float-right font-bold text-3xl">
                    &times;
                  </span>
                </button>
                <h1 className="font-bold text-xl">My Cart</h1>
                {showEmpty ? (
                  <div className="mt-20 flex flex-col items-center justify-center gap-4 font-bold text-3xl">
                    <ShoppingCart size={48} />
                    <h1>Your Cart is Empty</h1>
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
              </div>
            </section>
          )}
        </div>
      </nav>
    </header>
  );
};
