'use client';
import Image from 'next/image';
import React, { use, useState } from 'react';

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
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  return (
    <div className='product-images   flex '>
      <div className='flex flex-col flex-1/2'>
        {product.images.map((img, index) => (
          <Image
            onClick={() => setSelectedImage(img)}
            key={index}
            className='object-cover cursor-pointer'
            src={img}
            alt='product'
            width={200}
            height={200}
          />
        ))}
      </div>
      <div className='flex flex-1/1 max-h-[550px]'>
        <Image
          className='w-full'
          src={selectedImage}
          alt='product'
          width={700}
          height={800}
        />
      </div>
    </div>
  );
}
