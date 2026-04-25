'use client';

import Link from 'next/link';

function Footer() {
  return (
    <>
      <div className="px-[6%] lg:px-[8%] py-20 pb-8">
        <div className="flex flex-col lg:flex-row justify-between gap-10">
          <div className="w-full lg:w-[40%]">
            <Link
              href="/"
              className={`text-3xl lg:text-4xl font-bold Audiowide text-white`}
            >
              Liv<span className="text-(--prim-dark)">ora</span>
            </Link>
            <p className="text-(--text-light) DMSans my-5">
              Form is an architecture and design studio crafting inspired
              spaces. We create sustainable, bespoke envoirements that reflect
              client values and vision.
            </p>
            <div className="flex gap-2">
              <i className="bi bi-facebook border border-gray-500 rounded-full px-2 py-1 text-lg transition-all duration-300 text-white hover:-translate-y-1 cursor-pointer"></i>
              <i className="bi bi-behance border border-gray-500 rounded-full px-2 py-1 text-lg transition-all duration-300 text-white hover:-translate-y-1 cursor-pointer"></i>
              <i className="bi bi-instagram border border-gray-500 rounded-full px-2 py-1 text-lg transition-all duration-300 text-white hover:-translate-y-1 cursor-pointer"></i>
              <i className="bi bi-dribbble border border-gray-500 rounded-full px-2 py-1 text-lg transition-all duration-300 text-white hover:-translate-y-1 cursor-pointer"></i>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <h3 className="text-white font-bold Rethink text-xl mb-5">
                  Links
                </h3>

                <div className="flex flex-col space-y-1">
                  <Link
                    href="#home"
                    className="text-(--text-light) DMSans transition-all duration-300 hover:text-white hover:ml-2"
                  >
                    Home
                  </Link>
                  <Link
                    href="#about"
                    className="text-(--text-light) DMSans transition-all duration-300 hover:text-white hover:ml-2"
                  >
                    About Us
                  </Link>
                  <Link
                    href="#expertise"
                    className="text-(--text-light) DMSans transition-all duration-300 hover:text-white hover:ml-2"
                  >
                    Expertise
                  </Link>
                  <Link
                    href="#testimonial"
                    className="text-(--text-light) DMSans transition-all duration-300 hover:text-white hover:ml-2"
                  >
                    Testimonial
                  </Link>
                  <Link
                    href="#contact"
                    className="text-(--text-light) DMSans transition-all duration-300 hover:text-white hover:ml-2"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>

              <div>
                <h3 className="text-white font-bold Rethink text-xl mb-5">
                  Top Products
                </h3>

                <div className="flex flex-col space-y-1">
                  <Link
                    href="#"
                    className="text-(--text-light) DMSans transition-all duration-300 hover:text-white hover:ml-2"
                  >
                    Chairs
                  </Link>
                  <Link
                    href="#"
                    className="text-(--text-light) DMSans transition-all duration-300 hover:text-white hover:ml-2"
                  >
                    Dresser
                  </Link>
                  <Link
                    href="#"
                    className="text-(--text-light) DMSans transition-all duration-300 hover:text-white hover:ml-2"
                  >
                    Sofas
                  </Link>
                  <Link
                    href="#"
                    className="text-(--text-light) DMSans transition-all duration-300 hover:text-white hover:ml-2"
                  >
                    Storage
                  </Link>
                  <Link
                    href="#"
                    className="text-(--text-light) DMSans transition-all duration-300 hover:text-white hover:ml-2"
                  >
                    Tables
                  </Link>
                </div>
              </div>

              <div>
                <h3 className="text-white font-bold Rethink text-xl mb-5">
                  Contact
                </h3>

                <div className="flex flex-col">
                  <Link
                    href=""
                    className="text-(--text-light) DMSans transition-all duration-300 hover:text-white"
                  >
                    info@Example.com
                  </Link>
                  <p className="text-(--text-light) mt-4 DMSans">
                    New York - 245 West 29th Street, Suite 1201, NY 1000
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
