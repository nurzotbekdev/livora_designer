'use client';

import Image from 'next/image';

import expertisData from '@/app/Json/Expertise.json';

function Expertise() {
  return (
    <>
      <div className="px-[6%] lg:px-[8%] py-20 pt-30" id="expertise">
        <div className="text-center">
          <span className="text-lg Rethink font-semibold uppercase text-(--text-light)">
            Our distinctive expertise
          </span>
          <h1 className="text-3xl md:text-5xl Rethink font-semibold wr">
            Designing and shaping <br />
            unique spaces
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 pt-15 gap-6">
          {expertisData.map((item) => (
            <div
              key={item.id}
              className="border border-gray-200/20 group rounded-md text-center px-6 py-4 overflow-hidden cursor-pointer"
            >
              <h3 className="text-2xl Rethink font-semibold">{item.title}</h3>
              <p className="DMSans text-gray-500 mb-2">{item.desc}</p>
              <div className="overflow-hidden rounded mb-4">
                <Image
                  src={item.img}
                  alt={item.title}
                  width={600}
                  height={200}
                  className="mx-auto rounded transition-transform duration-500 ease-out group-hover:scale-110"
                />
              </div>

              <button className="Rethink font-medium text-lg cursor-pointer flex justify-center items-center w-full gap-2 border py-1 border-gray-200/20 hover:bg-gray-200/10 transition-all duration-300">
                Learn More <i className="bi bi-arrow-right pt-1"></i>
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Expertise;
