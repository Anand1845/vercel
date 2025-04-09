"use client";
import { getData } from "@/components/service";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { ProductCard } from "../productcard";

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

export const Jewelery = ({ slug }: { slug: string }) => {
  const router = useRouter();

  const { data, isLoading, error } = useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: getData,
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading products</p>;

  const productsArray = Array.isArray(data) ? data : [];

  const filterProd = productsArray.filter((product) => {
    const slugifiedSlug = slugify(slug.toLowerCase());

    return (
      slugify(product.category.toLowerCase()).includes(slugifiedSlug) ||
      slugify(product.title.toLowerCase()).includes(slugifiedSlug) ||
      slugify(product.description.toLowerCase()).includes(slugifiedSlug)
    );
  });

  function slugify(text: string) {
    return text
      .toLowerCase()
      .replace(/'/g, "")
      .replace(/\s+/g, "-")
      .replace(/[^\w\-]+/g, "")
      .replace(/\-\-+/g, "-")
      .replace(/^-+/, "")
      .replace(/-+$/, "");
  }

  const handleCategoryChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    router.push(`/search/${event.target.value}`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-accent text-foreground">
      <section className="mx-auto inline w-[98%] sm:block md:hidden">
        <select
          className="m-6 h-10 w-[90%] rounded-md border border-gray-300 px-4"
          onChange={handleCategoryChange}
          defaultValue={slug}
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

      {/* Products Grid */}
      <main className="flex-grow px-4 py-8">
        {filterProd.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filterProd.map((product) => (
              <div key={product.id}>
                <ProductCard data={product} />
              </div>
            ))}
          </div>
        ) : (
          <p>No products available</p>
        )}
      </main>
    </div>
  );
};
