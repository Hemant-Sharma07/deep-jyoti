import React, { useEffect } from "react";
import AOS from "aos";

const Contact = () => {
  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <div className="bg-linear-to-br from-violet-50 via-purple-50 to-indigo-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="max-w-4xl mx-auto mb-12">
          <h1
            className="text-xl sm:text-2xl font-bold text-violet-900 mb-4 text-center"
            data-aos="fade-down"
            data-aos-duration="800"
          >
            Contact Us
          </h1>
          <p
            className="text-gray-600 text-center text-lg max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            We'd love to hear from you! Get in touch with us for any queries,
            feedback, or inquiries.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Information */}
            <div
              className="bg-white rounded-xl shadow-lg p-6 sm:p-8 lg:p-10"
              data-aos="fade-right"
              data-aos-duration="800"
            >
              <div className="mb-8">
                <h2 className="text-lg sm:text-xl font-bold text-violet-900 mb-3">
                  Get In Touch
                </h2>
                <div className="w-16 h-1 bg-linear-to-r from-violet-500 to-purple-500 rounded-full"></div>
                <p className="text-gray-600 mt-4">
                  Reach out to us through any of the following channels. We're
                  here to help!
                </p>
              </div>

              <div className="space-y-6">
                <div
                  className="flex items-start gap-4 p-4 rounded-lg hover:bg-violet-50 transition-colors duration-300 group"
                  data-aos="fade-up"
                  data-aos-delay="100"
                >
                  <div className="bg-linear-to-br from-violet-500 to-purple-600 p-4 rounded-xl shadow-md group-hover:shadow-lg transition-shadow duration-300 shrink-0">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div className="grow">
                    <h3 className="font-bold text-violet-900 mb-2 text-lg">
                      Address
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Near Choupad
                      <br />
                      Village Banskho, Jaipur
                      <br />
                      Rajasthan - 303305
                      <br />
                      India
                    </p>{" "}
                  </div>
                </div>

                <div
                  className="flex items-start gap-4 p-4 rounded-lg hover:bg-violet-50 transition-colors duration-300 group"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  <div className="bg-linear-to-br from-violet-500 to-purple-600 p-4 rounded-xl shadow-md group-hover:shadow-lg transition-shadow duration-300 shrink-0">
                    <svg
                      className="w-6 h-6 text-white"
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
                  </div>
                  <div className="grow">
                    <h3 className="font-bold text-violet-900 mb-2 text-lg">
                      Phone
                    </h3>
                    <a
                      href="tel:+919876543210"
                      className="text-violet-600 hover:text-violet-800 transition-colors duration-300 text-lg font-medium inline-block"
                    >
                      +91-7732854346
                    </a>
                  </div>
                </div>

                <div
                  className="flex items-start gap-4 p-4 rounded-lg hover:bg-violet-50 transition-colors duration-300 group"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <div className="bg-linear-to-br from-violet-500 to-purple-600 p-4 rounded-xl shadow-md group-hover:shadow-lg transition-shadow duration-300 shrink-0">
                    <svg
                      className="w-6 h-6 text-white"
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
                  </div>
                  <div className="grow">
                    <h3 className="font-bold text-violet-900 mb-2 text-lg">
                      Email
                    </h3>
                    <a
                      href="mailto:info@deepjyotiaggrabatti.com"
                      className="text-violet-600 hover:text-violet-800 transition-colors duration-300 text-base break-all"
                    >
                      shubhamsharma7568@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Media Section (Optional) */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="font-semibold text-violet-900 mb-4">
                  Follow Us
                </h3>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="bg-violet-100 hover:bg-violet-200 text-violet-700 p-3 rounded-lg transition-colors duration-300"
                    aria-label="Facebook"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="bg-violet-100 hover:bg-violet-200 text-violet-700 p-3 rounded-lg transition-colors duration-300"
                    aria-label="Instagram"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div
              className="bg-white rounded-xl shadow-lg p-6 sm:p-8 lg:p-10"
              data-aos="fade-left"
              data-aos-duration="800"
            >
              <div className="mb-8">
                <h2 className="text-lg sm:text-xl font-bold text-violet-900 mb-3">
                  Send Us a Message
                </h2>
                <div className="w-16 h-1 bg-linear-to-r from-violet-500 to-purple-500 rounded-full"></div>
                <p className="text-gray-600 mt-4">
                  Fill out the form below and we'll get back to you as soon as
                  possible.
                </p>
              </div>

              <form className="space-y-5">
                <div data-aos="fade-up" data-aos-delay="100">
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-violet-900 mb-2"
                  >
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none transition-all duration-300 hover:border-violet-300"
                    placeholder="Enter your full name"
                  />
                </div>
                <div data-aos="fade-up" data-aos-delay="200">
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-violet-900 mb-2"
                  >
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none transition-all duration-300 hover:border-violet-300"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div data-aos="fade-up" data-aos-delay="300">
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-violet-900 mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none transition-all duration-300 hover:border-violet-300"
                    placeholder="+91 12345 67890"
                  />
                </div>
                <div data-aos="fade-up" data-aos-delay="400">
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-violet-900 mb-2"
                  >
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none transition-all duration-300 resize-none hover:border-violet-300"
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-linear-to-r from-violet-600 to-purple-600 text-white py-3 px-6 rounded-lg font-bold hover:from-violet-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 text-lg"
                  data-aos="fade-up"
                  data-aos-delay="500"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
