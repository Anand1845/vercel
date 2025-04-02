"use client";
// import { ToastContainer, toast } from "react-toastify";
import { DataContext } from "@/providers/context-api";
import Image from "next/image";
import { useContext } from "react";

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

export const CartCards: React.FC<{ obj: Product }> = ({ obj }) => {
  const { cartItem, setCartItem, setCartCount } = useContext(DataContext);
  const getRemoved = () => {
    const items = cartItem.filter((item) => item.id !== obj.id);
    setCartItem(items);
    setCartCount((prev) => prev - 1);
  };

  return (
    <div>
      <button
        onClick={getRemoved}
        type="button"
        className="float-left font-bold text-xl"
      >
        &times;
      </button>
      <div className="flex w-full items-center px-2 py-4">
        <div className="flex items-center">
          <div className="h-30 w-30">
            <Image
              className="object-contain"
              src={obj.image}
              alt={obj.title}
              width={120}
              height={120}
            />
          </div>
          <div>
            Name: {obj.title} price: {obj.price}
          </div>
        </div>
      </div>
    </div>
  );
};
