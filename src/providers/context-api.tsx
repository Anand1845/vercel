"use client";
import { type ReactNode, createContext, useState } from "react";

interface Rating {
  rate: number;
  count: number;
}

interface Item {
  id: number;
  price: number;
  rating: Rating;
  title: string;
  image: string;
  category: string;
  description: string;
}

interface DataContextType {
  item: Item | null;
  setItem: React.Dispatch<React.SetStateAction<Item | null>>;
  wishItem: Item[];
  setWishItem: React.Dispatch<React.SetStateAction<Item[]>>;
  cartItem: Item[];
  setCartItem: React.Dispatch<React.SetStateAction<Item[]>>;
  remove: number;
  setRemove: React.Dispatch<React.SetStateAction<number>>;
  wishCount: number;
  setWishCount: React.Dispatch<React.SetStateAction<number>>;
  cartCount: number;
  setCartCount: React.Dispatch<React.SetStateAction<number>>;
  result: Item[];
  setResult: React.Dispatch<React.SetStateAction<Item[]>>;
}

export const DataContext = createContext<DataContextType>({
  item: null,
  setItem: () => {},
  wishItem: [],
  setWishItem: () => {},
  cartItem: [],
  setCartItem: () => {},
  remove: 0,
  setRemove: () => {},
  wishCount: 0,
  setWishCount: () => {},
  cartCount: 0,
  setCartCount: () => {},
  result: [],
  setResult: () => {},
});

interface MyProviderProps {
  children: ReactNode;
}

export const MyProvider: React.FC<MyProviderProps> = ({ children }) => {
  const [item, setItem] = useState<Item | null>(null);
  const [wishItem, setWishItem] = useState<Item[]>([]);
  const [cartItem, setCartItem] = useState<Item[]>([]);
  const [remove, setRemove] = useState<number>(0);
  const [wishCount, setWishCount] = useState<number>(0);
  const [cartCount, setCartCount] = useState<number>(0);
  const [result, setResult] = useState<Item[]>([]);

  return (
    <DataContext.Provider
      value={{
        item,
        setItem,
        wishItem,
        setWishItem,
        cartItem,
        setCartItem,
        remove,
        setRemove,
        wishCount,
        setWishCount,
        cartCount,
        setCartCount,
        result,
        setResult,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
