'use client';

import CountUp from 'react-countup';

function Hero() {
  return (
    <>
      <div className="px-[4%] lg:px-[6%] hero-header" id="home">
        <div className="hero-content w-full lg:w-1/2 sm:mt-0 mt-4">
          <h1 className="text-4xl md:text-6xl font-semibold">
            Strong foundations, lasting results
          </h1>
          <p className="my-5 w-full lg:w-[72%]">
            Our team crafts thoughtful, modern spaces that balance beauty,
            purpose, and sustainability for every client we serve.
          </p>
          <button className="Rethink font-semibold px-8 py-2.5 text-xl bg-(--prim) mt-4 text-white hover:bg-white hover:text-black rounded-full transition-all duration-300 cursor-pointer">
            Get Started
          </button>
        </div>

        <div className="md:absolute bottom-0 right-0 p-5 flex flex-col mt-8 md:mt-0 rounded-md bg-black">
          <h1 className="text-2xl mb-2 font-semibold">About our studio</h1>
          <p className="w-full lg:w-[70%] text-(--text-light)">
            An architecture and interiors studio shaping unique, enduring spaces
            for clients to thrive.
          </p>
          <div className="grid grid-cols-3 gap-6 mt-4">
            <div className="flex flex-col">
              <h2 className="text-2xl sm:text-4xl Rethink font-bold text-(--prim)">
                <CountUp start={0} end={73} duration={2} />+
              </h2>
              <p className="text-(--prim-light)">Finished projects</p>
            </div>

            <div className="flex flex-col">
              <h2 className="text-2xl sm:text-4xl Rethink font-bold text-(--prim)">
                <CountUp start={0} end={1685} duration={2} />+
              </h2>
              <p className="text-(--prim-light)">Satisfied clients</p>
            </div>

            <div className="flex flex-col">
              <h2 className="text-2xl sm:text-4xl Rethink font-bold text-(--prim)">
                <CountUp start={0} end={5} duration={5} />K
              </h2>
              <p className="text-(--prim-light)">Dreams realized</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
