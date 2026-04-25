'use client';

import Image from 'next/image';

import partner1 from '@/public/partner-1.webp';
import partner2 from '@/public/partner-2.webp';
import partner3 from '@/public/partner-3.webp';
import partner4 from '@/public/partner-4.webp';
import partner5 from '@/public/partner-5.webp';
import partner6 from '@/public/partner-6.webp';

const partner = [partner1, partner2, partner3, partner4, partner5, partner6];

function WorkBanner() {
  return (
    <>
      <div className="px-[6%] lg:px-[8%] py-20 work-banner">
        <div className="flex flex-col h-full lg:flex-row justify-center items-center text-center">
          <h2 className="text-white Rethink text-4xl lg:text-6xl font-bold">
            Transform your vision with Forms&rsquo;s expertise
          </h2>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6">
        {partner.map((item, index) => (
          <div
            key={index}
            className="border-r border-b border-l border-gray-500 p-4 flex items-center justify-center"
          >
            <Image
              src={item}
              alt="partner-img"
              className="opacity-50 hover:opacity-100 transition-all duration-300 cursor-pointer"
            />
          </div>
        ))}
      </div>
    </>
  );
}

export default WorkBanner;
