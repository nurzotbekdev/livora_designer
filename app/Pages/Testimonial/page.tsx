'use client';

import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

import testbg from '@/public/testimonials-bg.jpg';
import testimonealData from '@/app/Json/Testimonials.json';

function Testimonial() {
  return (
    <>
      <div
        className="px-[6%] lg:px-[8%] py-20 pt-10 flex gap-10 flex-col-reverse lg:flex-row"
        id="testimonials"
      >
        <div className="w-full lg:w-1/2 testimonial-image relative">
          <Image
            src={testbg}
            alt="testimonial"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>

        <div className="w-full lg:w-1/2">
          <div>
            <div className="flex flex-col">
              <div className="w-full">
                <span className="text-lg Rethink font-semibold text-gray-400 uppercase">
                  Our cllients say
                </span>
              </div>
              <div className="w-full mt-4">
                <h1 className="text-3xl md:text-5xl Rethink font-semibold">
                  Here&rsquo;s What{' '}
                  <span className="text-(--prim)">
                    {' '}
                    warm words our clients{' '}
                  </span>
                  Say
                </h1>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mt-4">
              <h1 className="text-6xl">4.80</h1>
              <div className="flex flex-col items-center pt-2">
                <div className="stars-icon flex items-center gap-1 bg-(--prim) text-white px-3 py-1 rounded-full">
                  <i className="bi bi-star-fill text-xs"></i>
                  <i className="bi bi-star-fill text-xs"></i>
                  <i className="bi bi-star-fill text-xs"></i>
                  <i className="bi bi-star-fill text-xs"></i>
                  <i className="bi bi-star-fill text-xs"></i>
                </div>
                <p className="">2,688 reviews</p>
              </div>
              <p className="w-full lg:w-[70%] font-semibold Rethink">
                From concept to reality, the team turned my vision into a
                stunning, livable space. I couldn&rsquo;t be happier with this!
              </p>
            </div>
          </div>
          <div className="mt-8">
            <Swiper
              slidesPerView={1}
              spaceBetween={0}
              loop={true}
              autoplay={{
                delay: 2000,
              }}
              modules={[Autoplay]}
              speed={1500}
            >
              {testimonealData.map((test) => (
                <SwiperSlide key={test.id}>
                  <p className="text-xl text-(--text-light) font-semibold tracking-wide Rethink">
                    {test.desc}
                  </p>
                  <div className="flex items-center gap-3 mt-6">
                    <Image
                      src={test.image}
                      alt={test.name}
                      width={60}
                      height={60}
                      className="rounded-full h-15 w-15 object-cover"
                    />
                    <div className="flex flex-col">
                      <h3 className="text-xl font-semibold">{test.name}</h3>
                      <p className="font-semibold text-gray-400">{test.role}</p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </>
  );
}

export default Testimonial;
