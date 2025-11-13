import React, { use } from 'react';
import Products from '../Products/Products';

const LatestProducts = ({LatestProductsPromise}) => {
const products = use (LatestProductsPromise);
console.log(products);


    return (
        <div>
<div className='flex justify-center items-center'>
    <h2 className="text-5xl font-extrabold  my-20 relative inline-block overflow-hidden ">
  <span className="animated-gradient ">Latest <span className="text-transparent bg-clip-text ">Products</span>
  </span>
</h2>
</div>
            <div className='grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ' >
                {
                    products?.slice(0,6).map(product => <Products key={products._id}
                        product = {product}>

                        </Products>)
                }

            </div>
        </div>
    );
};

export default LatestProducts;