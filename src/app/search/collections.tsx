import Link from "next/link";

export function Collections() {
  return (
    <section className="hidden w-[12%] bg-accent px-4 md:block">
      <p className="text-gray-400 text-xs">Collections</p>
      <ul>
        <Link href="/search">
          <li className="cursor-pointer pt-2 text-sm">All</li>
        </Link>
        <Link href="/search/mens-clothing">
          <li className="cursor-pointer pt-2 text-sm hover:underline hover:underline-offset-3">
            Mens clothing
          </li>
        </Link>
        <Link href="/search/womens-clothing">
          <li className="cursor-pointer pt-2 text-sm hover:underline hover:underline-offset-3">
            Womens clothing
          </li>
        </Link>
        <Link href="/search/electronics">
          <li className="cursor-pointer pt-2 text-sm hover:underline hover:underline-offset-3">
            Electronics
          </li>
        </Link>
        <Link href="/search/jewelery">
          <li className="cursor-pointer pt-2 text-sm hover:underline hover:underline-offset-3">
            Jewelery
          </li>
        </Link>
        <Link href="/search/jackets">
          <li className="cursor-pointer pt-2 text-sm hover:underline hover:underline-offset-3">
            Jackets
          </li>
        </Link>
        <Link href="/search/kids">
          <li className="cursor-pointer pt-2 text-sm hover:underline hover:underline-offset-3">
            Kids
          </li>
        </Link>
        <Link href="/search/pets">
          <li className="cursor-pointer pt-2 text-sm hover:underline hover:underline-offset-3">
            Pets
          </li>
        </Link>
        <Link href="/search/shirts">
          <li className="cursor-pointer pt-2 text-sm hover:underline hover:underline-offset-3">
            Shirts
          </li>
        </Link>
        <Link href="/search/stickers">
          <li className="cursor-pointer pt-2 text-sm hover:underline hover:underline-offset-3">
            Stickers
          </li>
        </Link>
      </ul>
    </section>
  );
}
