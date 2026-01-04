"use client";

import { useState } from "react";
import Image from "next/image";

type MenuItem = {
  name: string;
  price: number;
  popular?: boolean;
  vegan?: boolean;
  seafood?: boolean;
};

type MenuCategory = {
  title: string;
  subtitle?: string;
  note?: string;
  items: MenuItem[];
};

export default function Menu() {
  const [activeTab, setActiveTab] = useState("combinations");

  const menuCategories: Record<string, MenuCategory> = {
    combinations: {
      title: "Combinations",
      items: [
        { name: "Chicken & Shrimp", price: 65 },
        { name: "NY Steak & Chicken", price: 68 },
        { name: "NY Steak & Shrimp", price: 70 },
        { name: "NY Steak & Lobster", price: 85 },
        { name: "NY Steak, Chicken & Shrimp", price: 80, popular: true },
        { name: "NY Steak, Lobster & Shrimp", price: 100 },
        { name: "NY Steak Only (8 oz)", price: 64 },
        { name: "Teriyaki Chicken", price: 60 },
        { name: "Filet Mignon (8 oz)", price: 75 },
        { name: "Filet & Shrimp", price: 85 },
        { name: "Filet & Lobster", price: 94 },
        { name: "Filet & Chicken", price: 84 },
        { name: "Filet, Chicken, Shrimp", price: 90 },
        { name: "Filet, Lobster & Shrimp", price: 105, popular: true },
        { name: "Ribeye (8 oz)", price: 68 },
        { name: "Ribeye & Shrimp", price: 76 },
        { name: "Ribeye & Chicken", price: 74 },
        { name: "Ribeye & Lobster", price: 90 },
        { name: "Ribeye, Lobster & Shrimp", price: 105, popular: true },
        { name: "Vegetarian Combo", price: 55, vegan: true },
        { name: "Salmon (6 oz)", price: 58, seafood: true },
        { name: "Wild Lobster (10 oz)", price: 86, seafood: true },
        { name: "Garlic Shrimp (12 pcs)", price: 56, seafood: true },
      ],
    },
    kids: {
      title: "Kids Menu",
      subtitle: "Ages 3-12 Only",
      items: [
        { name: "Chicken & Shrimp", price: 36 },
        { name: "NY Steak & Chicken", price: 36 },
        { name: "NY Steak & Shrimp", price: 38 },
      ],
    },
    sides: {
      title: "Sides",
      note: "Minimum of 5 sides must be purchased per side",
      items: [
        { name: "House Salad", price: 5, vegan: true },
        { name: "Edamame", price: 5, vegan: true },
        { name: "Noodles", price: 5 },
        { name: "Gyoza (3 pcs)", price: 5 },
        { name: "Asparagus", price: 5, vegan: true },
        { name: "Miso Soup", price: 5 },
      ],
    },
    wagyu: {
      title: "A5 Japanese Wagyu",
      note: "Minimum of 4 orders must be purchased",
      items: [
        { name: "NY Steak (4 oz)", price: 110 },
        { name: "Ribeye (4 oz)", price: 120 },
        { name: "Filet Mignon (4 oz)", price: 130 },
      ],
    },
    kosher: {
      title: "Kosher",
      note: "Kosher menu only for an all kosher event",
      items: [
        { name: "Kosher Chicken", price: 70 },
        { name: "Kosher Steak", price: 75 },
        { name: "Steak & Chicken", price: 80 },
      ],
    },
  };

  return (
    <section id="menu" className="py-20 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient">Our Menu</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            All meals are served with fried rice, our seasonal vegetables & signature sauces. 
            All prices are per guest and do not include tax.
          </p>
        </div>

        {/* Menu Image */}
        <div className="mb-12 flex justify-center">
          <div className="relative w-full max-w-4xl aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
            <Image
              src="/2026 Updated Menu (Price Increase).png"
              alt="Hibachi SoCal Menu"
              fill
              className="object-contain bg-gray-900 p-4"
            />
          </div>
        </div>

        {/* Menu Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {Object.keys(menuCategories).map((key) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === key
                  ? "bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 text-dark"
                  : "bg-gray-800 text-white hover:bg-gray-700"
              }`}
            >
              {menuCategories[key as keyof typeof menuCategories].title}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuCategories[activeTab as keyof typeof menuCategories].items.map((item, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-lg p-6 border border-gray-800 hover:border-yellow-400 transition-all hover:shadow-lg"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                  {item.name}
                  {item.popular === true && (
                    <span className="text-xs bg-red-600 text-white px-2 py-1 rounded">MOST POPULAR</span>
                  )}
                </h3>
              </div>
              <div className="flex items-center justify-between mt-4">
                <div className="flex gap-2">
                  {item.vegan === true && (
                    <span className="text-xs bg-green-600 text-white px-2 py-1 rounded">VEGAN</span>
                  )}
                  {item.seafood === true && (
                    <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded">SEAFOOD</span>
                  )}
                </div>
                <span className="text-2xl font-bold text-gradient">${item.price}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        {menuCategories[activeTab as keyof typeof menuCategories].note && (
          <div className="mt-8 text-center">
            <p className="text-red-500 font-semibold">
              {menuCategories[activeTab as keyof typeof menuCategories].note}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

