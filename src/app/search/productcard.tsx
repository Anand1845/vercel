import Image from "next/image";
import Link from "next/link";
interface Rating {
  rate: number;
  count: number;
}

interface Product {
  data: {
    id: number;
    price: number;
    rating: Rating;
    title: string;
    image: string;
    category: string;
    description: string;
  };
}
export const ProductCard: React.FC<Product> = ({ data }) => {
  if (!data)
    return <h3 className="text-center text-red-500">Data is not fetched...</h3>;

  return (
    <div className="relative m-auto aspect-square h-auto max-h-[275px] w-[100%] flex-none">
      <Link className="relative block h-full w-full" href="/">
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-neutral-800 bg-background hover:border-blue-600">
          <Image
            className="relative h-full w-full object-contain duration-300 hover:scale-105"
            src={data?.image}
            alt=""
            height={300}
            width={300}
          />
          <div className="absolute bottom-2 left-4 mr-4 flex h-[40px] flex-row justify-around gap-2 rounded-full border border-gray-200 p-2 backdrop-blur-md dark:bg-black/70">
            <h3 className="line-clamp-1 text-pretty font-semibold text-sm">
              ABT products
            </h3>
            <p className="flex flex-none items-center rounded-full bg-blue-600 p-1 font-semibold text-white text-xs">
              ${data?.price} USD
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
};
