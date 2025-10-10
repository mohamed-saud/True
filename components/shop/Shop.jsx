import ListProduct from '../product/ListProduct';

function Shop() {
  return (
    <div className='mt-[90px] container m-auto'>
      <div className='flex'>
        <div className='sidebar'></div>
        <div>
          <ListProduct />
        </div>
      </div>
    </div>
  );
}

export default Shop;
