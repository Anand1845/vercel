"use client";
import { Carouselobj } from "@/components/carouselobj";
import Loader from "@/components/loader";
import { getData } from "@/components/service";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";

export function Homecard() {
  const {
    data: products,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: getData,
  });

  if (isLoading)
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader />
      </div>
    );
  if (error)
    return (
      <div className="text-center text-lg text-red-500">
        Error fetching data
      </div>
    );

  if (!products || products.length === 0) {
    return (
      <div className="text-center text-gray-500 text-lg">
        No products available
      </div>
    );
  }

  const [product1, product2, product3] = products;

  return (
    <>
      <section className="grid h-full w-full gap-4 bg-accent p-4 text-foreground sm:grid-cols-6 sm:grid-rows-2 lg:max-h-[calc(100vh-200px)] lg:max-w-screen-2xl">
        <div className="row-span-2 sm:col-span-4">
          <Link href="/selected" className="relative block h-full w-full">
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-neutral-700 bg-background hover:border-blue-600">
              <Image
                className="relative h-full w-full object-contain duration-300 hover:scale-105"
                src={product1?.image}
                alt={product1?.title}
                width={500}
                height={500}
              />
              <div className="absolute bottom-2 left-4 mr-4 flex h-[40px] flex-row justify-around gap-2 rounded-full border border-gray-200 p-2 backdrop-blur-md dark:bg-black/70">
                <h3 className="line-clamp-1 text-pretty font-semibold text-sm">
                  Bag products
                </h3>
                <p className="flex flex-none items-center rounded-full bg-blue-600 p-1 font-semibold text-white text-xs">
                  ${product1?.price} USD
                </p>
              </div>
            </div>
          </Link>
        </div>

        <div className="row-span-1 sm:col-span-2">
          <Link href="/selected" className="relative block h-full w-full">
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-neutral-700 bg-background hover:border-blue-600">
              <Image
                className="relative h-full w-full object-contain duration-300 hover:scale-105"
                src={product2?.image}
                alt={product2?.title}
                width={200}
                height={200}
              />
              <div className="absolute bottom-2 left-4 mr-4 flex h-[40px] flex-row justify-around gap-2 rounded-full border border-gray-200 p-2 backdrop-blur-md dark:bg-black/70">
                <h3 className="line-clamp-1 text-pretty font-semibold text-sm">
                  Shirt products
                </h3>
                <p className="flex flex-none items-center rounded-full bg-blue-600 p-1 font-semibold text-white text-xs">
                  ${product2?.price} USD
                </p>
              </div>
            </div>
          </Link>
        </div>

        <div className="row-span-1 sm:col-span-2">
          <Link href="/selected" className="relative block h-full w-full">
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-neutral-700 bg-background hover:border-blue-600">
              <Image
                className="relative h-full w-full object-contain duration-300 hover:scale-105"
                src={product3?.image}
                alt={product3?.title}
                width={200}
                height={200}
              />
              <div className="absolute bottom-2 left-4 mr-4 flex h-[40px] flex-row justify-around gap-2 rounded-full border border-gray-200 p-2 backdrop-blur-md dark:bg-black/70">
                <h3 className="line-clamp-1 text-pretty font-semibold text-sm">
                  Jacket products 
                </h3>
                <p className="flex flex-none items-center rounded-full bg-blue-600 p-1 font-semibold text-white text-xs">
                  ${product3?.price} USD
                </p>
              </div>
            </div>
          </Link>
        </div>
      </section>
      <Carouselobj />
    </>
  );
}
