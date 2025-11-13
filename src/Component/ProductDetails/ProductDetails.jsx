

// import React, { useEffect, useState } from 'react';
// import { useParams, useNavigate } from 'react-router'; // ✅ import useNavigate

// const ProductDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate(); // ✅ initialize navigate
//   const [product, setProduct] = useState(null);

//   useEffect(() => {
//     fetch(`https://cargo-connect-server.vercel.app/products/${id}`)
//       .then(res => res.json())
//       .then(data => setProduct(data))
//       .catch(err => console.error(err));
//   }, [id]);

//   if (!product) return <p className="text-center mt-10 text-lg">Loading product details...</p>;

//   return (
//     <div className="max-w-4xl mx-auto mt-12 bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-200">
      
//       {/* Back Button */}
//       <div className="p-4 ">
//         <button
//           onClick={() => navigate('/')} // ✅ go to home page
//           className="text-black hover:text-cyan-800 font-bold "
//         >
//           ← Back to Home
//         </button>
//       </div>

//       {/* Image */}
//       {product.productImage && (
//         <div className="h-80 overflow-hidden">
//           <img
//             src={product.productImage}
//             alt={product.productName}
//             className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
//           />
//         </div>
//       )}

//       {/* Product Info */}
//       <div className="p-8">
//         <h2 className="text-3xl font-bold mb-4 text-gray-800">{product.productName || "N/A"}</h2>
//         <p className="text-gray-600 mb-6">
//           {product.description || "High-quality, carefully crafted, and designed to meet your everyday needs."}
//         </p>

//         <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
//           <div className="bg-gray-100 rounded-lg p-4 text-center shadow-sm">
//             <p className="text-gray-500 text-sm">Price</p>
//             <p className="text-lg font-semibold text-gray-800">${product.priceUSD || 0}</p>
//           </div>
//           <div className="bg-gray-100 rounded-lg p-4 text-center shadow-sm">
//             <p className="text-gray-500 text-sm">Origin</p>
//             <p className="text-lg font-semibold text-gray-800">{product.originCountry || "Unknown"}</p>
//           </div>
//           <div className="bg-gray-100 rounded-lg p-4 text-center shadow-sm">
//             <p className="text-gray-500 text-sm">Quantity</p>
//             <p className="text-lg font-semibold text-gray-800">{product.availableQuantity || 0}</p>
//           </div>
//           <div className="bg-gray-100 rounded-lg p-4 text-center shadow-sm col-span-2 sm:col-span-1">
//             <p className="text-gray-500 text-sm">Rating</p>
//             <p className="text-lg font-semibold text-yellow-500">⭐ {product.rating || 0}</p>
//           </div>
//         </div>

//         <div className="mt-6 flex gap-4">
//           <button className="flex-1 btn btn-primary rounded-lg font-semibold hover:bg-blue-300 transition-colors">
//             Import
//           </button>
//           <button className="flex-1 btn btn-secondary text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors">
//             Export
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductDetails;

//real code

import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { AuthContext } from "../../Contexts/AuthContext"; // ✅ import context
import Swal from "sweetalert2";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext); // ✅ get logged-in user
  const [product, setProduct] = useState(null);

  // Fetch product details
  useEffect(() => {
    fetch(`https://cargo-connect-server.vercel.app/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error(err));
  }, [id]);
  console.log(product);

  if (!product)
    return <p className="text-center mt-10 text-lg">Loading product details...</p>;

  // ✅ Import product function
  const handleImport = () => {
    if (!user) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login to import this product.",
      });
      return;
    }

    const importData = {
      productId: product._id,
      name: product.productName,
      image: product.productImage,
      price: product.price,
      rating: product.Rating,
      origin_country: product.originCountry,
      quantity: product.quantity,
      buyer_email: user.email,
    };

    fetch("https://cargo-connect-server.vercel.app/imports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(importData),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Import response:", data);

        if (data.insertedId) {
          Swal.fire({
            title: "Product Imported!",
            text: "Your product has been added to your imports.",
            icon: "success",
            confirmButtonText: "Go to My Imports",
          }).then(() => {
            navigate("/myImports"); // ✅ go to import page
          });
        } else {
          Swal.fire({
            title: "Oops!",
            text: "Something went wrong while importing the product.",
            icon: "error",
          });
        }
      })
      .catch((error) => console.error("Error importing product:", error));
  };

  return (
    <div className="max-w-4xl mx-auto mt-12 bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-200">
      {/* Back Button */}
      <div className="p-4">
        <button
          onClick={() => navigate("/")}
          className="text-black hover:text-cyan-800 font-bold"
        >
          ← Back to Home
        </button>
      </div>

      {/* Image */}
      {product.productImage && (
        <div className="h-80 overflow-hidden">
          <img
            src={product.productImage}
            alt={product.productName}
            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      {/* Product Info */}
      <div className="p-8">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">
          {product.productName || "N/A"}
        </h2>
        <p className="text-gray-600 mb-6">
          {product.description ||
            "High-quality, carefully crafted, and designed to meet your everyday needs."}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div className="bg-gray-100 rounded-lg p-4 text-center shadow-sm">
            <p className="text-gray-500 text-sm">Price</p>
            <p className="text-lg font-semibold text-gray-800">
              ${product.price || 0}
            </p>
          </div>
          <div className="bg-gray-100 rounded-lg p-4 text-center shadow-sm">
            <p className="text-gray-500 text-sm">Origin</p>
            <p className="text-lg font-semibold text-gray-800">
              {product.originCounty || "Unknown"}
            </p>
          </div>
          <div className="bg-gray-100 rounded-lg p-4 text-center shadow-sm">
            <p className="text-gray-500 text-sm"> Avilable Quantity</p>
            <p className="text-lg font-semibold text-gray-800">
              {product.quantity || 0}
            </p>
          </div>
          <div className="bg-gray-100 rounded-lg p-4 text-center shadow-sm col-span-2 sm:col-span-1">
            <p className="text-gray-500 text-sm">Rating</p>
            <p className="text-lg font-semibold text-yellow-500">
              ⭐ {product.Rating || 0}
            </p>
          </div>
        </div>

       <div className="flex items-center gap-4 mt-4">
  <button
    onClick={handleImport}
    className="flex-1 btn bg-gray-400 rounded-lg font-semibold hover:bg-white transition-colors"
  >
    Import Now
  </button>

  <Link to="/addExport" className="flex-1">
    <button className="btn btn-secondary w-full text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors">
      Export Now
    </button>
  </Link>
</div>

      </div>
    </div>
  );
};

export default ProductDetails;


// import React, { useContext, useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router";
// import { AuthContext } from "../../Contexts/AuthContext"; // ✅ import context
// import Swal from "sweetalert2";

// const ProductDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { user } = useContext(AuthContext); // ✅ get logged-in user
//   const [product, setProduct] = useState(null);

//   // Fetch product details
//   useEffect(() => {
//     fetch(`https://cargo-connect-server.vercel.app/products/${id}`)
//       .then((res) => res.json())
//       .then((data) => setProduct(data))
//       .catch((err) => console.error(err));
//   }, [id]);

//   if (!product)
//     return <p className="text-center mt-10 text-lg">Loading product details...</p>;

//   // ✅ Import product function
//   const handleImport = () => {
//     if (!user) {
//       Swal.fire({
//         icon: "warning",
//         title: "Login Required",
//         text: "Please login to import this product.",
//       });
//       return;
//     }

//     const importData = {
//       productId: product._id,
//       name: product.productName,
//       image: product.productImage,
//       price: product.priceUSD,
//       rating: product.rating,
//       origin_country: product.originCountry,
//       quantity: product.availableQuantity,
//       buyer_email: user.email,
//     };

//     fetch("https://cargo-connect-server.vercel.app/imports", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(importData),
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         console.log("Import response:", data);

//         if (data.insertedId) {
//           Swal.fire({
//             title: "Product Imported!",
//             text: "Your product has been added to your imports.",
//             icon: "success",
//             confirmButtonText: "Go to My Imports",
//           }).then(() => {
//             navigate("/myImports"); // ✅ go to import page
//           });
//         } else {
//           Swal.fire({
//             title: "Oops!",
//             text: "Something went wrong while importing the product.",
//             icon: "error",
//           });
//         }
//       })
//       .catch((error) => console.error("Error importing product:", error));
//   };

//   return (
//     <div className="max-w-4xl mx-auto mt-12 bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-200">
//       {/* Back Button */}
//       <div className="p-4">
//         <button
//           onClick={() => navigate("/")}
//           className="text-black hover:text-cyan-800 font-bold"
//         >
//           ← Back to Home
//         </button>
//       </div>

//       {/* Image */}
//       {product.productImage && (
//         <div className="h-80 overflow-hidden">
//           <img
//             src={product.productImage}
//             alt={product.productName}
//             className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
//           />
//         </div>
//       )}

//       {/* Product Info */}
//       <div className="p-8">
//         <h2 className="text-3xl font-bold mb-4 text-gray-800">
//           {product.productName || "N/A"}
//         </h2>
//         <p className="text-gray-600 mb-6">
//           {product.description ||
//             "High-quality, carefully crafted, and designed to meet your everyday needs."}
//         </p>

//         <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
//           <div className="bg-gray-100 rounded-lg p-4 text-center shadow-sm">
//             <p className="text-gray-500 text-sm">Price</p>
//             <p className="text-lg font-semibold text-gray-800">
//               ${product.priceUSD || 0}
//             </p>
//           </div>
//           <div className="bg-gray-100 rounded-lg p-4 text-center shadow-sm">
//             <p className="text-gray-500 text-sm">Origin</p>
//             <p className="text-lg font-semibold text-gray-800">
//               {product.originCountry || "Unknown"}
//             </p>
//           </div>
//           <div className="bg-gray-100 rounded-lg p-4 text-center shadow-sm">
//             <p className="text-gray-500 text-sm">Quantity</p>
//             <p className="text-lg font-semibold text-gray-800">
//               {product.availableQuantity || 0}
//             </p>
//           </div>
//           <div className="bg-gray-100 rounded-lg p-4 text-center shadow-sm col-span-2 sm:col-span-1">
//             <p className="text-gray-500 text-sm">Rating</p>
//             <p className="text-lg font-semibold text-yellow-500">
//               ⭐ {product.rating || 0}
//             </p>
//           </div>
//         </div>

//         <div className="mt-6 flex gap-4">
//           <button
//             onClick={handleImport}
//             className="flex-1 btn btn-primary rounded-lg font-semibold hover:bg-blue-300 transition-colors"
//           >
        
//           </button>
//           <button className="flex-1 btn btn-secondary text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors">
//             Export
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductDetails;
