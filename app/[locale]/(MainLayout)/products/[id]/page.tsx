import React from 'react';
import ProductOverview from '@/components/product/productOvarview';
import ListProduct from '@/components/product/ListProduct';

export default async function Page() {
  return (
    <div className='md:mt-[90px] mt-10'>
      <div className='container m-auto flex flex-col gap-10 md:mb-20 '>
        <ProductOverview />
        <div className='related-products flex flex-col  px-5'>
          <h1 className='text-2xl'>Related Products</h1>
          <ListProduct />
        </div>
      </div>
    </div>
  );
}
