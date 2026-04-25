'use client';

import Image from 'next/image';

import starShape from '@/public/star-shapp.png';

function MarqueeSider1() {
  return (
    <div className="marquee bg-white py-2 overflow-hidden">
      <div className="marqueen__text flex items-center gap-10">
        <MarqueeItem text="Home built for life" />
        <MarqueeItem text="Comfort crafted for living" />
        <MarqueeItem text="Spaces that grow with you" />
        <MarqueeItem text="Design for lifelong comfort" />

        <MarqueeItem text="Home built for life" />
        <MarqueeItem text="Comfort crafted for living" />
        <MarqueeItem text="Spaces that grow with you" />
        <MarqueeItem text="Design for lifelong comfort" />
      </div>
    </div>
  );
}

export default MarqueeSider1;

function MarqueeItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-8 whitespace-nowrap">
      <h2 className="marquee-text text-3xl font-bold">{text}</h2>
      <Image
        src={starShape}
        alt="starShape"
        width={25}
        height={25}
        className="pt-1"
      />
    </div>
  );
}
