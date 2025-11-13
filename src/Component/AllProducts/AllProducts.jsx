// import React, { useEffect, useState } from 'react';
// import Products from '../Products/Products'; // make sure this path is correct

// const AllProducts = () => {
//   const [products, setExports] = useState([]);

//   // 🔹 Fetch products from your API when the page loads
//   // useEffect(() => {
//   //   fetch('https://cargo-connect-server.vercel.app/exports')  // <-- put your actual API URL here
//   //     .then(res => res.json())
//   //     .then(data => setProducts(data))
//   //     .catch(error => console.error('Error fetching products:', error));
//   // }, []);
//   useEffect(() => {
//   fetch("https://cargo-connect-server.vercel.app/exports")
//     .then(res => res.json())
//     .then(data => setExports(userExports))
//     .catch(error=>console.log("Error fetching products:", error));
    
// }, []);

//   return (
//     <div>
//       <h2 className='text-4xl font-bold text-center my-10 mx-10 text-gray-700'>
//        All <span className='text-cyan-900'>Products</span>
//       </h2>

//       <div className='grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
//         {
//           products.map(product => (
//             <Products 
//               key={product._id} 
//               product={product} 
//             />
//           ))
//         }
//       </div>
//     </div>
//   );
// };

// export default AllProducts;

import React, { useEffect, useState } from "react";
import Products from "../Products/Products";

const AllProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://cargo-connect-server.vercel.app/exports")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error("Error fetching products:", error));
  }, []); 

  return (
    <div className="max-w-6xl mx-auto my-10 px-4">
      <h2 className="text-4xl font-extrabold text-center mb-10 text-gray-700">
  <span className="animated-gradient "> All  <span className="text-transparent bg-clip-text ">Products</span>
</span>
      </h2>

      {products.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          No products found yet. Try adding some exports!
        </p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Products
              key={product._id}
              product={product} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AllProducts;

