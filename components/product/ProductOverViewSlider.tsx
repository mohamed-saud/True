'use client';
import { cn } from '@/lib/utils';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import React, { useState } from 'react';

const product = {
  name: 'iPhone 12 Pro Moment Case – Blue',
  price: '$149.00',
  images: [
    '/products/blue-case-back.jpg',
    '/products/blue-case-side.jpg',
    '/products/blue-case-front.jpg',
  ],
};
export default function ProductOverViewSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  function handlePrevClick() {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? product.images.length - 1 : prevIndex - 1
    );
  }
  function handleNextClick() {
    setCurrentIndex((prevIndex) =>
      prevIndex === product.images.length - 1 ? 0 : prevIndex + 1
    );
  }
  return (
    <div className='product-images   md:flex flex flex-col-reverse gap-5  md:flex-row mb-10 md:mb-0 '>
      <div className='flex md:flex-col  flex-1/2 gap-2   justify-center'>
        {product.images.map((img, index) => (
          <Image
            onClick={() => setCurrentIndex(index)}
            key={index}
            className='object-cover cursor-pointer md:w-auto md:h-auto'
            src={img}
            alt='product'
            width={100}
            height={100}
            priority
          />
        ))}
      </div>
      <div className='flex flex-1/1 max-h-[550px] h-[500px] md:w-[400px] relative md:w-[500px]  '>
        <button
          onClick={handlePrevClick}
          className=' cursor-pointer'>
          <ArrowLeft />
        </button>

        <div className='flex flex-1/1 max-h-[550px] h-[500px] w-[400px] relative md:w-[500px] overflow-hidden '>
          <div
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            className='w-full flex transition-all duration-500 ease-in-out h-full absolute  top-0 left-0 transform-x-[-100%]'>
            {product.images.map((img, index) => (
              <Image
                key={index}
                className='object-cover  w-auto h-auto'
                src={img}
                alt='product'
                width={800}
                height={800}
                priority
              />
            ))}
          </div>
        </div>
        <button
          onClick={handleNextClick}
          className=' cursor-pointer'>
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
