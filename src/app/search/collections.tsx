"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function Collections() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const sort = searchParams.get("sort") || "";

  const categories = [
    { name: "All", slug: "" },
    { name: "Mens clothing", slug: "mens-clothing" },
    { name: "Womens clothing", slug: "womens-clothing" },
    { name: "Electronics", slug: "electronics" },
    { name: "Jewelery", slug: "jewelery" },
    { name: "Jackets", slug: "jackets" },
    { name: "Kids", slug: "kids" },
    { name: "Pets", slug: "pets" },
    { name: "Shirts", slug: "shirts" },
    { name: "Stickers", slug: "stickers" },
  ];

  const currentSlug = pathname?.split("/")[2] || "";

  const handleCategoryClick = (slug: string) => {
    const path = slug ? `/search/${slug}` : "/search";
    const url = sort ? `${path}?sort=${sort}` : path;
    router.push(url);
  };

  return (
    <section className="hidden w-[12%] bg-accent px-4 md:block">
      <p className="text-gray-400 text-xs">Collections</p>
      <ul>
        {categories.map((cat) => (
          // biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
          <li
            key={cat.slug}
            onClick={() => handleCategoryClick(cat.slug)}
            className={`cursor-pointer pt-2 text-sm transition-all ${
              currentSlug === cat.slug
                ? "underline underline-offset-4"
                : "hover:underline hover:underline-offset-3"
            }`}
          >
            {cat.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
