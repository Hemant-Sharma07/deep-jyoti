import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import HeroSlider from "../components/HeroSlider";
import ProductCard from "../components/ProductCard";
import { boxProducts, pacProducts } from "../../public/index.js";

const Home = () => {
  // Get first 4 PAC products
  const firstFourPacProducts = pacProducts.slice(0, 4);

  // Get first 4 Box products
  const firstFourBoxProducts = boxProducts.slice(0, 4);

  // Get PAC products 5-8 (indices 4-7)
  const pacProductsFiveToEight = pacProducts.slice(4, 8);

  // Get Box products 5-8 (indices 4-7)
  const boxProductsFiveToEight = boxProducts.slice(4, 8);

  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-violet-50 via-purple-50 to-indigo-50">
      {/* Hero Slider */}
      <div className="my-12" data-aos="fade-down" data-aos-duration="800">
        <HeroSlider />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* PAC Products Section - First Row */}
        <div className="mb-12" data-aos="fade-up">
          <h2
            className="text-xl sm:text-2xl font-bold text-violet-900 mb-8 text-start"
            data-aos="fade-right"
          >
            Sugandh PAC Varg
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {firstFourPacProducts.map((product, index) => (
              <div key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                <ProductCard
                  image={product.image}
                  title={product.name}
                  description={product.desc}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Box Products Section - Second Row */}
        <div className="mb-12" data-aos="fade-up">
          <h2
            className="text-xl sm:text-2xl font-bold text-violet-900 mb-8 text-start"
            data-aos="fade-right"
          >
            Premium Dhoop & Box Shreni
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {firstFourBoxProducts.map((product, index) => (
              <div key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                <ProductCard
                  image={product.image}
                  title={product.name}
                  description={product.desc}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Banner Section */}
        <div className="mb-12 my-16" data-aos="zoom-in" data-aos-duration="800">
          <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-violet-600 via-purple-600 to-indigo-600 shadow-2xl">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
              <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
              <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
              <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-white rounded-full blur-2xl"></div>
            </div>

            <div className="relative px-6 sm:px-12 lg:px-16 py-12 sm:py-16 lg:py-20 text-center">
              <div className="max-w-4xl mx-auto space-y-6">
                {/* Icon/Decoration */}
                <div className="flex justify-center mb-4">
                  <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full">
                    <svg
                      className="w-12 h-12 sm:w-16 sm:h-16 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      />
                    </svg>
                  </div>
                </div>

                {/* Main Heading */}
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                  Premium Quality Fragrances
                </h2>

                {/* Subheading */}
                <p className="text-lg sm:text-xl lg:text-2xl text-violet-100 mb-6 leading-relaxed">
                  Experience the divine essence of traditional Indian fragrances
                  <br className="hidden sm:block" />
                  crafted with pure ingredients and timeless expertise
                </p>

                {/* Features Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                    <div className="text-3xl mb-2">✨</div>
                    <h3 className="text-white font-semibold text-lg mb-2">
                      Pure Ingredients
                    </h3>
                    <p className="text-violet-100 text-sm">
                      Made with natural and authentic materials
                    </p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                    <div className="text-3xl mb-2">🌿</div>
                    <h3 className="text-white font-semibold text-lg mb-2">
                      Traditional Craft
                    </h3>
                    <p className="text-violet-100 text-sm">
                      Handcrafted with generations of expertise
                    </p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                    <div className="text-3xl mb-2">🌸</div>
                    <h3 className="text-white font-semibold text-lg mb-2">
                      Exotic Scents
                    </h3>
                    <p className="text-violet-100 text-sm">
                      A wide range of captivating fragrances
                    </p>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="mt-8">
                  <Link to="/products">
                    <button className="bg-white text-violet-700 font-bold px-8 py-4 rounded-lg hover:bg-violet-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 text-lg">
                      Explore Our Collection
                    </button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Bottom Wave Decoration */}
            <div className="absolute bottom-0 left-0 w-full">
              <svg
                viewBox="0 0 1200 120"
                preserveAspectRatio="none"
                className="w-full h-12 fill-white opacity-20"
              >
                <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"></path>
              </svg>
            </div>
          </div>
        </div>

        {/* PAC Products Section - Third Row (Products 5-8) */}
        <div className="mb-12" data-aos="fade-up">
          <h2
            className="text-xl sm:text-2xl font-bold text-violet-900 mb-8 text-start"
            data-aos="fade-right"
          >
            Divine PAC Edition
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {pacProductsFiveToEight.map((product, index) => (
              <div
                key={`pac-5-8-${index}`}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <ProductCard
                  image={product.image}
                  title={product.name}
                  description={product.desc}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Box Products Section - Fourth Row (Products 5-8) */}
        <div data-aos="fade-up">
          <h2
            className="text-xl sm:text-2xl font-bold text-violet-900 mb-8 text-start"
            data-aos="fade-right"
          >
            Prakritik Box Edition
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {boxProductsFiveToEight.map((product, index) => (
              <div
                key={`box-5-8-${index}`}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <ProductCard
                  image={product.image}
                  title={product.name}
                  description={product.desc}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
