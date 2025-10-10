import React from 'react';

export default function page({ params }: { params: { slug: string } }) {
  console.log(params.slug);
  return <div>page </div>;
}
