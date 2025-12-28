"use client";

import { useState, useContext, useEffect } from "react";
import shirt from "../../../public/Images/tsh.jpeg";
import Image from "next/image";
import { CartContext } from "../../Cartprovider";
import { useRouter } from "next/navigation";


export default function ProductClient({ product, variants, orders }) {
  const router = useRouter()
  console.log(orders)
  const [pin, setpin] = useState("");
  const [Service, setService] = useState(null);
  // const [product, setProduct] = useState(null); 
  const {
    cart,
    subtotal,
    addToCart,
    removeFromCart,
    clearCart,
    buynow
  } = useContext(CartContext);

  const servicecheck = async () => {
    if (!pin.trim()) {
      setService(null);
      return;
    }

    let pins = await fetch("http://localhost:3000/api/pincode");
    let allpins = await pins.json();

    if (allpins.includes(parseInt(pin))) {
      setService(true);
    } else {
      setService(false);
    }
  };

  const onchange = (e) => {
    setpin(e.target.value)
  }

  const sizes = Array.isArray(product.size)
    ? product.size
    : product.size.split(',').map((s: string) => s.trim().toUpperCase());


  const refreshpage = (newsize, newcolor) => {
    const colorKey = newcolor.toLowerCase();
    const sizeKey = newsize.toUpperCase();

    if (!variants[colorKey] || !variants[colorKey][sizeKey]) return;

    const url = `http://localhost:3000/product/${variants[colorKey][sizeKey].slug}?size=${sizeKey}&color=${colorKey}`;
    router.push(url);
  };


  const searchParams = new URLSearchParams(window.location.search);

  // Step 1: Pehle color determine karo
  const defaultColor = Object.keys(variants)[0];
  const selectedColor = searchParams.get('color') || defaultColor;

  // Step 2: Ab size determine karo (color AVAILABLE hone ke baad)
  const defaultSize = Object.keys(variants[selectedColor])[0];
  const selectedSize = searchParams.get('size') || defaultSize;

  const [size, setsize] = useState(selectedSize);
  const [color, setcolor] = useState(selectedColor);
   useEffect(() => {
    setsize(selectedSize);
    setcolor(selectedColor)
    
  }, [selectedSize, selectedColor])

  const handleAddToCart = () => {
    // agar size ya color searchParams se nahi aaye

    addToCart(
      `${product.slug}-${size}-${color}`,
      product.title,
      product.price,
      1,
      size,
      color,
       product.img,
      product._id
    );

  };

 
  


  return (
    <>
      <section className="text-gray-600 body-font overflow-hidden">
        <div className="container px-5 py-24 mx-auto">
          <div className="lg:w-4/5 mx-auto flex flex-wrap">
            <img
              alt="Shirt"
              className="lg:w-1/2 lg:h-1/4 object-cover px-10 object-center rounded"
              src={product.img}
            />
            {product.availableqty === 0 && <div className="absolute left-60 top-100 bg-red-100 w-[380px] text-center flex justify-center items-center h-10 font-bold text-xl text-red-950 transform -rotate-15">This Item is Out of Stock</div>}
            <div className="lg:w-1/2 w-full lg:pl-10 lg:py-6 mt-6 lg:mt-0">
              <h2 className="text-sm title-font text-gray-500 tracking-widest">
                BIN ZAHEER
              </h2>

              <h1 className="text-gray-900 text-3xl title-font font-medium mb-1">
                {product.title} ({size} / {color})
              </h1>

              <div className="flex mb-4"></div>

              <p className="leading-relaxed">{product.desc}</p>

              <div className="flex mt-6 items-center pb-5 border-b-2 border-gray-100 mb-5">
                <div className="flex">
                  <span className="mr-3">Color</span>
                  <div className="flex gap-2">
                    {Object.keys(variants).includes('red') && Object.keys(variants['red']).includes(size) && (
                      <button
                        className={`border-2 rounded-full w-6 h-6 focus:outline-none cursor-pointer ${color === 'red' ? 'border-black' : 'border-gray-300'
                          } bg-red-950`}
                        onClick={() => { refreshpage(size, 'red'), setcolor('red') }} // yahan color select ho raha hai
                      ></button>
                    )}

                    {Object.keys(variants).includes('green') && Object.keys(variants['green']).includes(size) && (
                      <button
                        className={`border-2 rounded-full w-6 h-6 focus:outline-none cursor-pointer ${color === 'green' ? 'border-black' : 'border-gray-300'
                          } bg-green-950`}
                        onClick={() => { refreshpage(size, 'green'), setcolor('green') }}
                      ></button>
                    )}

                    {Object.keys(variants).includes('blue') && Object.keys(variants['blue']).includes(size) && (
                      <button
                        className={`border-2 rounded-full w-6 h-6 focus:outline-none cursor-pointer ${color === 'blue' ? 'border-black' : 'border-gray-300'
                          } bg-blue-950`}
                        onClick={() => { refreshpage(size, 'blue'), setcolor('blue') }}
                      ></button>
                    )}

                    {Object.keys(variants).includes('yellow') && Object.keys(variants['yellow']).includes(size) && (
                      <button
                        className={`border-2 rounded-full w-6 h-6 focus:outline-none cursor-pointer ${color === 'yellow' ? 'border-black' : 'border-gray-300'
                          } bg-yellow-400`}
                        onClick={() => { refreshpage(size, 'yellow'), setcolor('yellow') }}
                      ></button>
                    )}
                  </div>
                </div>

                <div className="flex ml-6 items-center">
                  <span className="mr-3">Size</span>
                  <select
                    value={size}
                    onChange={(e) => {setsize(e.target.value);  refreshpage(e.target.value, color) }}
                    className="rounded border py-2 pl-3 pr-10 border-gray-300 cursor-pointer"
                  >
                    {sizes.map((s) => (
                      Object.keys(variants[color]).includes(s) && <option key={s} value={s} className="cursor-pointer">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex">
                <span className="title-font font-medium text-2xl text-gray-900">
                  {product.price} PKR
                </span>

                <button disabled={product.availableqty === 0} onClick={() => { buynow(`${product.slug}-${size}-${color}`, product.title, product.price, 1, size, color, product.img, product._id) }} className="lex ml-auto text-white bg-sky-950 px-6 py-2 rounded cursor-pointer">
                  Buy Now
                </button>

                <button
                  disabled={product.availableqty === 0}
                  onClick={() => handleAddToCart()}
                  className="flex ml-4 text-white bg-sky-950 px-6 py-2 rounded cursor-pointer"
                >
                  Add To Cart
                </button>
              </div>

              <div className="pincode flex mt-5">
                <input
                  type="text"
                  onChange={onchange}
                  placeholder="Enter Your Pincode"
                  className="border-sky-950 border-2 outline-0 px-2"
                />
                <button
                  onClick={servicecheck}
                  className="flex ml-4 text-white bg-sky-950 px-6 py-2 rounded cursor-pointer"
                >
                  Check
                </button>
              </div>

              {Service === true && (
                <p className="text-green-800 mt-1">
                  Yay! We deliver to your area.
                </p>
              )}
              {Service === false && (
                <p className="text-red-800 mt-1">
                  Sorry! We do not deliver here yet.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}