import Link from "next/link";

export function Sort() {
  return (
    <section className="right hidden w-auto bg-accent px-6 md:block md:w-[12%]">
      <p className="text-gray-400 text-xs">Sort by</p>
      <ul className="space-y-2">
        <li>
          <Link
            href="/sort/relevance"
            className="cursor-pointer text-sm underline underline-offset-3"
          >
            Relevance
          </Link>
        </li>
        <li>
          <Link
            href="/sort/trending"
            className="cursor-pointer text-sm hover:underline hover:underline-offset-3"
          >
            Trending
          </Link>
        </li>
        <li>
          <Link
            href="/sort/latest"
            className="cursor-pointer text-sm hover:underline hover:underline-offset-3"
          >
            Latest Arrivals
          </Link>
        </li>
        <li>
          <Link
            href="/sort/low-high"
            className="cursor-pointer text-sm hover:underline hover:underline-offset-3"
          >
            Price: Low To High
          </Link>
        </li>
        <li>
          <Link
            href="/sort/high-low"
            className="cursor-pointer text-sm hover:underline hover:underline-offset-3"
          >
            Price: High To Low
          </Link>
        </li>
      </ul>
    </section>
  );
}
