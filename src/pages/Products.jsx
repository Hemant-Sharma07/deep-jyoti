import React from "react";
import ProductCard from "../components/ProductCard";
import { boxProducts, pacProducts } from "../../public/index.js";

const Products = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-violet-50 via-purple-50 to-indigo-50 py-4">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-xl sm:text-2xl font-bold text-violet-900 mb-4 text-center">
          Our Products
        </h1>

        {/* PAC Products Section */}
        <div className="mb-12">
          <h2 className="text-lg sm:text-xl font-bold text-violet-900 mb-4 text-start">
            Sugandh PAC Varg
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
            {pacProducts.map((product, index) => (
              <ProductCard
                key={`pac-${index}`}
                image={product.image}
                title={product.name}
                description={product.desc}
              />
            ))}
          </div>
        </div>

        {/* Box Products Section */}
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-violet-900 mb-4 text-start">
            Premium Dhoop & Box Shreni
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
            {boxProducts.map((product, index) => (
              <ProductCard
                key={`box-${index}`}
                image={product.image}
                title={product.name}
                description={product.desc}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
