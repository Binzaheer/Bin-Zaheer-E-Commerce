"use client";

import { usePathname } from "next/navigation";
import { createContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import LoadingBar from "react-top-loading-bar";
import { ToastContainer, toast, Bounce } from "react-toastify";
export const CartContext = createContext();

export default function CartProvider({ children }) {
  const pathname = usePathname();  // NEW — App Router way
  const router = useRouter()

  const [cart, setCart] = useState({});
  const [subtotal, setSubtotal] = useState(0);
  const [progress, setProgress] = useState(0);
  const [user, setUser] = useState({ value: null });

  // -----------------------
  // Load Cart + User
  // -----------------------
  useEffect(() => {
    setProgress(30);
    try {
      // Load Cart
      const savedCart = localStorage.getItem("cart");
      if (savedCart) {
        setCart(JSON.parse(savedCart));
        saveCart(JSON.parse(savedCart));
      }

      // Load User
      const token = localStorage.getItem("token");
      if (token) {
        setUser({ value: token });
      }
    } catch (err) {
      console.error("Error loading cart:", err);
      localStorage.removeItem("cart");
    }
  }, []);

  // -----------------------
  // Route change progress (App Router way)
  // -----------------------
  useEffect(() => {
    setProgress(60);
     setProgress(100)
  }, [pathname]);   // route change detected here

  // -----------------------
  // Save Cart
  // -----------------------
  const saveCart = (updatedCart) => {
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    let subt = 0;
    let keys = Object.keys(updatedCart);

    for (let i = 0; i < keys.length; i++) {
      subt += updatedCart[keys[i]].price * updatedCart[keys[i]].qty;
    }

    setSubtotal(subt);
  };

  // -----------------------
  // Add To Cart
  // -----------------------
  const addToCart = (itemCode, name, price, qty, size, variant, img, productId) => {
  let newCart = { ...cart };

  if (itemCode in newCart) {
    newCart[itemCode].qty += qty;
  } else {
    newCart[itemCode] = { 
      name, 
      price, 
      qty, 
      size, 
      variant,
      img,
      productId   // 👈 Add real Product._id here
    };
  }

  toast.success("Your Item Is Added!", {
    position: "top-left",
    autoClose: 2000,
    theme: "dark",
    transition: Bounce,
  });

  setCart(newCart);
  saveCart(newCart);
};

  // -----------------------
  // Remove From Cart
  // -----------------------
  const removeFromCart = (itemCode, qty) => {
    let newCart = { ...cart };

    if (itemCode in newCart) {
      newCart[itemCode].qty -= qty;
      if (newCart[itemCode].qty <= 0) {
        delete newCart[itemCode];
      }
    }

    setCart(newCart);
    saveCart(newCart);
  };

  // -----------------------
  // Clear Cart
  // -----------------------
  const clearCart = () => {
    setCart({});
    saveCart({});
  };

  //-----------
  // LOGOUT
  //-----------

  const logout = () => {
    localStorage.removeItem('token')
    router.push('/')
    setTimeout(() => {
      
      window.location.reload()
    }, 100);
  }

   //-----------
  // BUYNOW
  //-----------

   const buynow = (itemCode, name, price, qty, size, variant, img, productId) => {
    // Clear old cart
    let newCart = {};
    
    // Add only the selected product
    newCart[itemCode] = { 
      name, 
      price, 
      qty, 
      size, 
      variant,
      img,
      productId   // 👈 Add real Product._id here
    };

    setCart(newCart);
    saveCart(newCart);

    // Redirect user to checkout
    router.push("/checkout");
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        subtotal,
        user,
        progress,
        logout,
        buynow,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
