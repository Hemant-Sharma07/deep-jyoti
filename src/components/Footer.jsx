import React from "react";

const Footer = () => {
  return (
    <footer className="bg-violet-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Logo and Brand Name */}
          <div
            className="flex flex-col items-center md:items-start"
            data-aos="fade-right"
            data-aos-duration="800"
          >
            <img
              src="/d_logo.png"
              className="object-contain h-16 mb-4"
              alt="Deep Jyoti Logo"
              data-aos="zoom-in"
              data-aos-delay="100"
            />
            <h2 className="text-2xl font-bold text-white mb-2 logo-text">
              Deep Jyoti Aggrabatti
            </h2>
            <p className="text-violet-200 text-sm">
              Premium Fragrance Products
            </p>
          </div>

          {/* Address */}
          <div
            className="flex flex-col items-center md:items-start"
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="800"
          >
            <h3 className="text-xl font-semibold mb-4 text-violet-200">
              Address
            </h3>
            <div className="text-violet-100 space-y-2 text-sm md:text-base">
              <p>Near Choupad</p>
              <p>Village Banskho</p>
              <p>Jaipur, Rajasthan - 303305</p>
              <p>India</p>
            </div>
          </div>

          {/* Contact Information */}
          <div
            className="flex flex-col items-center md:items-start"
            data-aos="fade-left"
            data-aos-delay="300"
            data-aos-duration="800"
          >
            <h3 className="text-xl font-semibold mb-4 text-violet-200">
              Contact Us
            </h3>
            <div className="text-violet-100 space-y-3 text-sm md:text-base">
              <div
                className="flex items-center gap-3"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <svg
                  className="w-5 h-5 text-violet-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <a
                  href="tel:+919876543210"
                  className="hover:text-violet-300 transition-colors duration-300"
                >
                  +91 7732854346
                </a>
              </div>
              <div
                className="flex items-center gap-3"
                data-aos="fade-up"
                data-aos-delay="500"
              >
                <svg
                  className="w-5 h-5 text-violet-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <a
                  href="mailto:info@deepjyotiaggrabatti.com"
                  className="hover:text-violet-300 transition-colors duration-300"
                >
                  shubhamsharma7568@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="border-t border-violet-700 mt-8 pt-8"
          data-aos="fade-up"
          data-aos-delay="600"
          data-aos-duration="800"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-violet-300 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Deep Jyoti Aggrabatti. All rights
              reserved.
            </p>

            <div className="flex gap-6">
              <a
                href="#"
                className="text-violet-300 hover:text-white transition-colors duration-300 text-sm"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-violet-300 hover:text-white transition-colors duration-300 text-sm"
              >
                Terms of Service
              </a>
            </div>
          </div>

          {/* Bottom line */}
          <p className="text-center md:text-right text-violet-200 text-xs mt-4 opacity-80">
            Designed & Developed by{" "}
            <span className="font-medium">Hemant Sharma</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
