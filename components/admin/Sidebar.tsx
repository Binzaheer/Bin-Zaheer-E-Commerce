"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import logo from '../../public/Images/logo2.png';
import { FaTachometerAlt, FaUsers, FaBoxOpen, FaShoppingCart, FaPlus, FaImage } from 'react-icons/fa';
import { useState } from "react";

export default function Sidebar() {
  const path = usePathname();
  const [productsOpen, setProductsOpen] = useState(false);

  const menuItems = [
    { href: "/admin", label: "Dashboard", icon: <FaTachometerAlt /> },
    { href: "/admin/users", label: "Users", icon: <FaUsers /> },
    { 
      label: "Products", icon: <FaBoxOpen />, submenu: [
        { href: "/admin/products/add", label: "Add Product", icon: <FaPlus /> },
        { href: "/admin/products/view", label: "View Products", icon: <FaBoxOpen /> },
        { href: "/admin/products/images", label: "Image Uploader", icon: <FaImage /> },
      ]
    },
    { href: "/admin/orders", label: "Orders", icon: <FaShoppingCart /> },
  ];

  const Item = ({ href, label, icon }: any) => (
    <Link
      href={href}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition
        ${path === href
          ? "bg-blue-600 text-white"
          : "text-gray-400 hover:bg-gray-800 hover:text-white"}`
      }
    >
      <span className="text-lg">{icon}</span>
      <span className="font-medium">{label}</span>
    </Link>
  );

  const SubmenuItem = ({ href, label, icon }: any) => (
    <Link
      href={href}
      className={`flex items-center gap-3 px-8 py-2 rounded-lg text-sm transition
        ${path === href
          ? "bg-blue-500 text-white"
          : "text-gray-400 hover:bg-gray-800 hover:text-white"}`
      }
    >
      <span className="text-md">{icon}</span>
      <span>{label}</span>
    </Link>
  );

  return (
   <aside className="w-64 bg-[#111827] text-white fixed top-0 bottom-0 hidden md:flex flex-col">

  {/* Logo Section */}
  <div className="flex items-center justify-center h-20 border-b border-gray-700">
    <Image src={logo} alt="Logo" className="h-12 w-auto object-contain" />
  </div>

  {/* Menu Section */}
  <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-2">
    {menuItems.map((item, idx) => (
      <div key={idx}>
        {item.submenu ? (
          <div>
            <button
              onClick={() => setProductsOpen(!productsOpen)}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition
                ${item.submenu.some((sub: any) => sub.href === path) ? "bg-gray-800 text-white" : ""}`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
              <span className="ml-auto">{productsOpen ? "▲" : "▼"}</span>
            </button>

            {productsOpen && (
              <div className="flex flex-col mt-1">
                {item.submenu.map((sub: any, idx2: number) => (
                  <SubmenuItem key={idx2} href={sub.href} label={sub.label} icon={sub.icon} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <Item href={item.href} label={item.label} icon={item.icon} />
        )}
      </div>
    ))}
  </nav>

  {/* Footer */}
  <div className="px-4 py-4 border-t border-gray-700 text-gray-500 text-xs">
    Version 1.0.0
  </div>
</aside>

  );
}
