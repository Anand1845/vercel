"use client";
import { getData } from "@/components/service";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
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
  const router = useRouter();
  const { data, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: getData,
  });
  const handleCategoryChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    router.push(`/search/${event.target.value}`);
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

        <select className="m-6 h-10 w-[90%] rounded-md border border-gray-300 px-4">
          <option value="trending">Trending</option>
          <option value="latest">Latest Arrivals</option>
          <option value="low">Price: Low To High</option>
          <option value="high">Price: High To Low</option>
        </select>
      </section>

      <div className="min-h-screen">
        <main className="flex-grow px-4 py-8">
          {data.length > 0 ? (
            <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {data.map((image: Product) => (
                <li key={image.id}>
                  <div key={image.id} className="rounded-lg bg-background">
                    <ProductCard data={image} />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p>No images available</p>
          )}
        </main>
      </div>
    </div>
  );
};
