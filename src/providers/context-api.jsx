"use client";
import { useState } from "react";
import { createContext } from "react";
export const DataContext = createContext();
export const MyProvider = ({ children }) => {
  const [item, setItem] = useState(0);
  const [wishItem, setWishItem] = useState([]);
  const [cartItem, setCartItem] = useState([]);
  const [remove, setRemove] = useState(0);
  const [wishCount, setWishCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [result, setResult] = useState(0);
  return (
    <>
      <DataContext.Provider
        value={{
          item,
          setItem,
          wishItem,
          setWishItem,
          remove,
          setRemove,
          cartItem,
          setCartItem,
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
    </>
  );
};
