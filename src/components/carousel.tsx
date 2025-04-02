"use client";
// import { ToastContainer, toast } from "react-toastify";
import { DataContext } from "@/providers/context-api";
import Image from "next/image";
import Link from "next/link";
import { useContext } from "react";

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

export const Carousel: React.FC<{ obj: Product }> = ({ obj }) => {
  const { setItem } = useContext(DataContext);
  const setData = () => {
    setItem(obj);
  };

  return (
    <li
      key={obj.id}
      onClick={setData}
      onKeyDown={setData}
      className="relative aspect-square h-[30vh] max-h-[275px] w-2/3 max-w-[475px] flex-none md:w-1/3"
    >
      <Link href="/selected" className="relative block h-full w-full">
        <div className="relative mt-4 flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-neutral-200 bg-white hover:border-blue-600 dark:border-neutral-800 dark:bg-black">
          <Image
            className="relative h-full w-full object-contain duration-300 hover:scale-105"
            src={obj?.image}
            alt={obj.title}
            width={200}
            height={200}
          />
          <div className="absolute bottom-0 left-0 flex w-full items-center px-4 pb-4">
            <div className="flex items-center rounded-full border p-1 font-semibold text-black text-xs">
              <h3 className="mx-3 line-clamp-2">Acme products</h3>
              <p className="rounded-full bg-[#2563eb] p-[.4rem]">
                ${obj?.price} USD
              </p>
            </div>
          </div>
        </div>
      </Link>
    </li>
  );
};
