import React, { use } from 'react';
import ProductsCart from './ProductsCart';

const RecentProducts = ({recentProductsPromise, }) => {
    const latestProducts = use(recentProductsPromise) 
    console.log(latestProducts)
    return (
        <div>
            <h1 className='text-center text-2xl'>Recent Products</h1>
            <div className='grid grid-cols-3 gap-6 max-w-11/12 mx-auto'>
                {
                    latestProducts.map(product=><ProductsCart key={product._id} product={product}></ProductsCart>)
                }
            </div>
        </div>
    );
};

export default RecentProducts;