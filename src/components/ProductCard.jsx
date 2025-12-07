import React from "react";

const ProductCard = ({ image, title, description }) => {
  return (
    <div className="group bg-white rounded-lg sm:rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-violet-100 hover:border-violet-300 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative w-full h-40 sm:h-64 bg-linear-to-br from-violet-50 via-purple-50 to-indigo-50 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center p-2 sm:p-4">
          <img
            src={image}
            alt={title}
            className="max-w-full max-h-full w-auto h-auto object-contain group-hover:scale-110 transition-transform duration-500 ease-out"
          />
        </div>
        {/* Overlay gradient on hover */}
        <div className="absolute inset-0 bg-linear-to-t from-violet-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Content Container */}
      <div className="p-3 sm:p-6 flex flex-col grow bg-white">
        <h3 className="text-xs sm:text-md lg:text-lg font-bold text-violet-900 mb-2 sm:mb-3 line-clamp-2 group-hover:text-violet-600 transition-colors duration-300">
          {title}
        </h3>
        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed line-clamp-2 sm:line-clamp-3 grow hidden sm:block">
          {description}
        </p>

        {/* Decorative line */}
        <div className="mt-2 sm:mt-4 pt-2 sm:pt-4 border-t border-violet-100">
          <div className="w-8 sm:w-12 h-0.5 sm:h-1 bg-linear-to-r from-violet-500 to-purple-500 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
