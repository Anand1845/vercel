"use client";
import { getData } from "@/components/service";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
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

export const SearchResult = ({ slug }: { slug: string }) => {
  const searchParams = useSearchParams();
  const sort = searchParams.get("sort") || "relevance";
  console.log(sort);
  const router = useRouter();

  const { data, isLoading, error } = useQuery<Product[]>({
    queryKey: ["products", slug],
    queryFn: getData,
  });

  const slugify = (text: string) =>
    text
      .toLowerCase()
      .replace(/'/g, "")
      .replace(/\s+/g, "-")
      .replace(/[^\w\-]+/g, "")
      .replace(/\-\-+/g, "-")
      .replace(/^-+/, "")
      .replace(/-+$/, "");

  const filterProd =
    Array.isArray(data) && data.length > 0
      ? data.filter((product) => {
          const slugifiedSlug = slugify(slug);
          return (
            slugify(product.category).includes(slugifiedSlug) ||
            slugify(product.title).includes(slugifiedSlug) ||
            slugify(product.description).includes(slugifiedSlug)
          );
        })
      : [];

  const sortedProducts = [...filterProd];

  if (sort === "price-asc") {
    sortedProducts.sort((a, b) => a.price - b.price);
    console.log("called");
  } else if (sort === "price-dec") {
    sortedProducts.sort((a, b) => b.price - a.price);
  } else if (sort === "latest-dec") {
    sortedProducts.reverse();
  } else if (sort === "trending-dec") {
    sortedProducts.sort((a, b) => b.rating.count - a.rating.count);
  }

  const handleCategoryChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    router.push(`/search/${event.target.value}`);
  };

  if (isLoading)
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
      </div>
    );

  if (error)
    return <p className="text-center text-red-500">Error loading products</p>;
  const handlesubmit = (_e: React.FormEvent) => {
    // e.preventDefault()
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
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {sortedProducts.map((product) => (
              <div key={product.id}>
                <ProductCard data={product} />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center">
            No products available for "{slug.replace(/-/g, " ")}"
          </p>
        )}
      </main>
      <form method="get">
        <input type="text" />
        <button type="submit" onClick={handlesubmit}>
          submit
        </button>
      </form>
    </div>
  );
};
