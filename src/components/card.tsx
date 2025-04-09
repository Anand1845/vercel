import Image from "next/image";
import Link from "next/link";
interface CardProps {
  title: string;
  img: string;
  price: string | number;
}

export const Card: React.FC<CardProps> = ({ title, img, price }) => {
  return (
    <>
      <Link className="relative" href={`/product/${title}`}>
        <Image
          className="mx-auto my-auto h-full w-full object-contain pb-2 duration-300 hover:scale-105"
          src={img}
          alt={title}
          width={200}
          height={200}
        />
        <div className="absolute bottom-2 left-4 mr-4 flex h-[40px] flex-row justify-around gap-2 rounded-full border border-gray-200 p-2 backdrop-blur-md dark:bg-black/70">
          <h3 className="line-clamp-1 text-pretty font-semibold text-sm">
            {title}
          </h3>
          <p className="flex flex-none items-center rounded-full bg-blue-600 p-1 font-semibold text-white text-xs">
            ${price} USD
          </p>
        </div>
      </Link>
    </>
  );
};
