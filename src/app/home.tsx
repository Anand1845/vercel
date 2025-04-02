"use client";
import { Card } from "@/components/card";
import { Carouselobj } from "@/components/carouselobj";
import { getData } from "@/components/service";
import { useQuery } from "@tanstack/react-query";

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
    return <div className="mt-10 text-center text-xl">Loading...</div>;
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
    <section className="home mx-auto bg-[#fafafa] pt-4">
      <div className="App mx-auto h-96 w-[96%] gap-4 md:grid md:grid-cols-6 md:grid-rows-2 ">
        <div className="left relative col-span-4 row-span-2 rounded-2xl border border-gray-200 bg-white hover:ring hover:ring-blue-300">
          <Card
            title={product1?.title}
            img={product1?.image}
            price={product1?.price}
          />
        </div>
        <div className="relative rounded-2xl border border-gray-200 bg-white hover:ring-1 hover:ring-blue-400 hover:ease-in-out md:col-span-2 md:row-span-1">
          <Card
            title={product2?.title}
            img={product2?.image}
            price={product2?.price}
          />
        </div>
        <div className="relative rounded-2xl border border-gray-200 bg-white hover:ring-1 hover:ring-blue-400 hover:ease-in-out md:col-span-2 md:row-span-1">
          <Card
            title={product3?.title}
            img={product3?.image}
            price={product3?.price}
          />
        </div>
      </div>
      <Carouselobj />
    </section>
  );
}
