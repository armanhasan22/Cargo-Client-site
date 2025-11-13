import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import MyImports from '../myImports/myImports';

const Product = ({ product}) => {
  const [singleProducts, setSingleProduct] = useState(null);

  useEffect(() => {
    fetch(`https://cargo-connect-server.vercel.app/latestProducts/${product._id}`)
      .then(res => res.json())
      .then(data => setSingleProduct(data))
      .catch(err => console.error(err));
  }, [product._id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="card bg-base-100 shadow-xl p-4">
      <div className="card-body">
        {/* <h2 className="card-title">{product.productName}</h2> */}
        <img className='w-full h-48 object-cover rounded-t-lg' src={product.productImage} alt="" srcset="" />
         <h2 className="card-title">{product.productName}</h2>
        <p>Price: ${product.price}</p>
       <p className="text-gray-600 ">Origin: {product.
originCounty}</p>
          <p className="text-gray-600">Rating: ⭐ {product.Rating}</p>




        <div className="card-actions flex flex-col gap-2 mt-2">
          <Link to={`/productDetails/${product._id}`} className="btn bg-gray-400 w-full  ">
           See Details
          </Link>

    <div className='flex items-center gap-2 w-full '>
              <Link to={`/productDetails/${product._id}`} className="btn btn-secondary w-full">
            Import
          </Link>
        
    </div>
        </div>
      </div>
    </div>
  );
};

export default Product;


// import React from 'react';
// import { Link } from 'react-router'; // ✅ correct import

// const Product = ({ product }) => {
//   if (!product) return <p>Loading...</p>;

//   return (
//     <div className="card bg-base-100 shadow-xl p-4">
//       <div className="card-body">
//         {/* Product Image */}
//         <img
//           className="w-full h-48 object-cover rounded-t-lg"
//           src={product.productImage}
//           alt={product.productName}
//         />

//         {/* Product Info */}
//         <h2 className="card-title mt-2">{product.productName}</h2>
//         <p className="text-gray-700">Price: ${product.priceUSD}</p>
//         <p className="text-gray-600">Origin: {product.originCountry}</p>
//         <p className="text-gray-600">Rating: ⭐ {product.rating}</p>

//         {/* Buttons */}
//         <div className="card-actions flex flex-col gap-2 mt-4">
//           <Link
//             to={`/productDetails/${product._id}`}
//             className="btn btn-primary w-full"
//           >
//             See Details
//           </Link>

//           <div className="flex items-center gap-2 w-full">
//             <button className="btn btn-secondary w-1/2">Import</button>
//             <button className="btn btn-secondary w-1/2">Export</button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Product;
