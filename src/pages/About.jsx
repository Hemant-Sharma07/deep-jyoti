import React, { useEffect } from "react";
import AOS from "aos";

const About = () => {
  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-violet-50 via-purple-50 to-indigo-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-4xl mx-auto mb-16">
          <h1
            className="text-xl sm:text-2xl font-bold text-violet-900 mb-4 text-center"
            data-aos="fade-down"
            data-aos-duration="800"
          >
            About Us
          </h1>
        </div>

        {/* First Owner - Mahesh Chand Parashar */}
        {/* <div className=" mb-16">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-8 lg:p-12">
              <div
                className="flex items-center justify-center"
                data-aos="fade-right"
                data-aos-duration="800"
              >
                <div className="relative w-full max-w-md">
                  <div className="aspect-square rounded-xl overflow-hidden shadow-xl border-4 border-violet-200">
                    <img
                      src="/founder.jpeg"
                      alt="Mahesh Chand Parashar"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="absolute -bottom-4 -right-4 bg-violet-600 text-white px-6 py-2 rounded-lg shadow-lg">
                    <p className="font-semibold text-sm">Founder</p>
                  </div>
                </div>
              </div>
              <div
                className="flex flex-col justify-center"
                data-aos="fade-left"
                data-aos-duration="800"
                data-aos-delay="200"
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-violet-900 mb-4">
                  Mahesh Chand Parashar
                </h2>
                <div className="w-20 h-1 bg-linear-to-r from-violet-500 to-purple-500 rounded-full mb-6"></div>
                <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-4">
                  Mahesh Chand Parashar is the visionary founder of Deep Jyoti
                  Aggrabatti, bringing decades of expertise and passion to the
                  fragrance industry. With a deep-rooted commitment to
                  traditional Indian fragrance crafting techniques, he has
                  dedicated his life to creating premium quality agarbatti and
                  perfumes.
                </p>
                <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-4">
                  Under his leadership, the company has grown from a small
                  family business to a trusted name in the fragrance market. His
                  unwavering dedication to quality, purity, and authentic
                  traditional methods has earned Deep Jyoti a reputation for
                  excellence across India.
                </p>
                <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
                  Mahesh Chand's vision extends beyond business success; he aims
                  to preserve and promote the rich heritage of Indian fragrance
                  traditions while making them accessible to modern consumers
                  worldwide.
                </p>
              </div>
            </div>
          </div>
        </div> */}

        {/* Second Owner - Shubham Parashar */}
        <div className=" mb-16">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-8 lg:p-12">
              {/* Owner Description - Left Side */}
              <div
                className="flex flex-col justify-center order-2 md:order-1"
                data-aos="fade-right"
                data-aos-duration="800"
                data-aos-delay="200"
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-violet-900 mb-4">
                  Shubham Sharma
                </h2>
                <div className="w-20 h-1 bg-linear-to-r from-violet-500 to-purple-500 rounded-full mb-6"></div>
                <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-4">
                  Shubham Sharma, the dynamic founder, represents the new
                  generation of fragrance innovators at Deep Jyoti Aggrabatti.
                  Combining his business acumen with a deep appreciation for
                  traditional craftsmanship, he has been instrumental in
                  expanding the company's reach and modernizing its operations.
                </p>
                <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-4">
                  With a keen eye for quality and innovation, Shubham has
                  introduced modern techniques while preserving the authentic
                  essence of traditional fragrance making. His strategic vision
                  has helped Deep Jyoti establish a strong presence in both
                  domestic and international markets.
                </p>
                <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
                  Passionate about maintaining the highest standards of product
                  quality, Shubham ensures that every product bearing the Deep
                  Jyoti name reflects the company's commitment to excellence and
                  customer satisfaction.
                </p>
              </div>

              {/* Owner Image - Right Side */}
              <div
                className="flex items-center justify-center order-1 md:order-2"
                data-aos="fade-left"
                data-aos-duration="800"
              >
                <div className="relative w-full max-w-md">
                  <div className="aspect-square rounded-xl overflow-hidden shadow-xl border-4 border-violet-200">
                    <img
                      src="co_founder.jpeg"
                      alt="Shubham Sharma"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-4 -left-4 bg-violet-600 text-white px-6 py-2 rounded-lg shadow-lg">
                    <p className="font-semibold text-sm">Founder</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Brand Description Section */}
        <div className="">
          <div
            className="bg-white rounded-xl shadow-lg p-8 sm:p-12"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="300"
          >
            <h2
              className="text-3xl sm:text-4xl font-bold text-violet-900 text-center mb-6"
              data-aos="fade-down"
              data-aos-delay="400"
            >
              Deep Jyoti Aggrabatti
            </h2>
            <div
              className="flex justify-center mb-8"
              data-aos="zoom-in"
              data-aos-delay="500"
            >
              <div className="w-24 h-1 bg-linear-to-r from-violet-500 to-purple-500 rounded-full"></div>
            </div>
            <div className="space-y-4">
              <p className="text-gray-700 leading-relaxed text-base sm:text-lg text-center font-semibold">
                Since 2023
              </p>

              <p className="text-gray-700 leading-relaxed text-base sm:text-lg text-center">
                Deep Jyoti Aggrabatti stands as a beacon of excellence in the
                fragrance industry, blending time-honored traditional methods
                with contemporary innovation. Our brand represents a commitment
                to quality, purity, and the authentic essence of Indian
                fragrance traditions that have been passed down through
                generations.
              </p>

              <p className="text-gray-700 leading-relaxed text-base sm:text-lg text-center">
                From our humble beginnings, we have grown into a trusted name
                synonymous with premium agarbatti and perfumes. Each product is
                carefully crafted using the finest natural ingredients, ensuring
                that our customers experience the true richness of traditional
                Indian fragrances. Our range includes exquisite aromas like
                sandalwood, kasturi, lavender, mogra, rose, and many more
                handcrafted blends.
              </p>

              <p className="text-gray-700 leading-relaxed text-base sm:text-lg text-center">
                At Deep Jyoti, we believe in preserving the authentic heritage
                of fragrance-making while embracing modern techniques that
                enhance quality and accessibility. Our mission is to bring the
                divine essence of timeless Indian fragrances to homes and sacred
                spaces worldwide—creating moments of peace, spirituality, and
                aromatic delight.
              </p>

              <p className="text-gray-700 leading-relaxed text-base sm:text-lg text-center">
                With unwavering dedication to craftsmanship, sustainable
                practices, and customer satisfaction, Deep Jyoti Aggrabatti
                continues to inspire trust and deliver fragrances that uplift
                the mind, calm the senses, and illuminate the soul.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
