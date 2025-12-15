"use client";
import { getData } from "@/components/service";
import { useQuery } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { ProductCard } from "./productcard";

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

export const Allpage = () => {
  const searchParams = useSearchParams();
  const sort = searchParams.get("sort") || "relevance";
  const router = useRouter();

  const { data, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: getData,
  });

  const sortedProducts = useMemo(() => {
    if (!data) return [];

    const sorted = [...data];
    if (sort === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sort === "price-dec") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sort === "latest-dec") {
      sorted.reverse(); // this is placeholder, ideally use a created_at field
    } else if (sort === "trending-dec") {
      sorted.sort((a, b) => b.rating.count - a.rating.count);
    }

    return sorted;
  }, [data, sort]);

  const handleCategoryChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    router.push(`/search/${event.target.value}`);
  };

  const handleSortChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const sortValue = event.target.value;
    const currentPath = window.location.pathname;
    router.push(`${currentPath}?sort=${sortValue}`);
  };

  if (isLoading) return <h3>Loading.....</h3>;

  return (
    <div className="bg-accent text-foreground">
      <section className="mx-auto inline w-[98%] sm:block md:hidden">
        <select
          className="m-6 h-10 w-[90%] rounded-md border border-gray-300 px-4"
          onChange={handleCategoryChange}
        >
          <option value="all">All</option>
          <option value="mens-clothing">Men's Clothing</option>
          <option value="womens-clothing">Women's Clothing</option>
          <option value="electronics">Electronics</option>
          <option value="jewelery">Jewelery</option>
        </select>

        <select
          className="m-6 h-10 w-[90%] rounded-md border border-gray-300 px-4"
          onChange={handleSortChange}
          value={sort}
        >
          <option value="trending-dec">Trending</option>
          <option value="latest-dec">Latest Arrivals</option>
          <option value="price-asc">Price: Low To High</option>
          <option value="price-dec">Price: High To Low</option>
        </select>
      </section>

      <div className="min-h-screen">
        <main className="flex-grow px-4 py-8">
          {sortedProducts.length > 0 ? (
            <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {sortedProducts.map((product: Product) => (
                <li key={product.id}>
                  <div className="rounded-lg bg-background">
                    <ProductCard data={product} />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p>No products available</p>
          )}
        </main>
      </div>
    </div>
  );
};
