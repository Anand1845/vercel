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
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-neutral-700 bg-background hover:border-blue-600">
          <Image
            className="relative h-full w-full object-contain duration-300 hover:scale-105"
            src={obj?.image}
            alt={obj.title}
            width={200}
            height={200}
          />
          <div className="absolute bottom-2 left-4 mr-4 flex h-[40px] flex-row justify-around gap-2 rounded-full border border-gray-200 p-2 backdrop-blur-md dark:bg-black/70">
            <h3 className="line-clamp-1 text-pretty font-semibold text-sm">
              Vercel products
            </h3>
            <p className="flex flex-none items-center rounded-full bg-blue-600 p-1 font-semibold text-white text-xs">
              ${obj?.price} USD
            </p>
          </div>
        </div>
      </Link>
    </li>
  );
};
