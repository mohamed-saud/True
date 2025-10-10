import React from 'react';
import ProductOverview from '@/components/product/productOvarview';

export default async function Page() {
  return (
    <div className='mt-[90px]'>
      <div className='container m-auto'>
        <ProductOverview />
      </div>
    </div>
  );
}
