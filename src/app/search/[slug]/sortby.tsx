"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

export function Sort() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentSort = searchParams.get("sort") || "relevance";

  return (
    <section className="right hidden w-auto bg-accent px-6 md:block md:w-[12%]">
      <p className="text-gray-400 text-xs">Sort by</p>
      <ul className="space-y-2">
        {[
          { label: "Relevance", value: "relevance" },
          { label: "Trending", value: "trending-dsc" },
          { label: "Latest Arrivals", value: "latest-dsc" },
          { label: "Price: Low To High", value: "price-asc" },
          { label: "Price: High To Low", value: "price-dec" },
        ].map((option) => (
          <li key={option.value}>
            <Link
              href={`${pathname}?sort=${option.value}`}
              className={`cursor-pointer text-sm ${
                currentSort === option.value ? "underline" : "hover:underline"
              } underline-offset-3`}
            >
              {option.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
