
//real code 

// import React, { useContext, useEffect, useState } from "react";
// import { AuthContext } from "../../Contexts/AuthContext";
// import Swal from "sweetalert2";

// const MyImports = () => {
//   const { user } = useContext(AuthContext);
//   const [imports, setImports] = useState([]);

//   // Fetch imports for the logged-in user
//   useEffect(() => {

//     if (user?.email) {
//       fetch(`https://cargo-connect-server.vercel.app/imports?email=${user.email}`)
//         .then((res) => res.json())
//         .then((data) => setImports(data))
//         .catch((err) => console.error("Error fetching imports:", err));
//     }
//   }, [user?.email]);
// console.log(imports);
//   // Delete an import
//   const handleDeleteImports = (_id) => {
//     Swal.fire({
//       title: "Are you sure?",
//       text: "You won't be able to revert this!",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonText: "Yes, delete it!",
//     }).then((result) => {
//       if (result.isConfirmed) {
//         fetch(`https://cargo-connect-server.vercel.app/imports/${_id}`, { method: "DELETE" })
//           .then((res) => res.json())
//           .then((data) => {
//             if (data.deletedCount > 0) {
//               Swal.fire("Deleted!", "Your product has been removed.", "success");
//               setImports(imports.filter((item) => item._id !== _id));
//             }
//           })
//           .catch((err) => console.error("Error deleting import:", err));
//       }
//     });
//   };

//   return (
//     <div className="p-8">
//       <h3 className="text-2xl text-center text-secondary font-bold mb-6">
//         My Imports: {imports.length}
//       </h3>

//       <div className="overflow-x-auto">
//         <table className="table">
//           <thead>
//             <tr>
//               <th>Sl NO.</th>
//               <th>Product</th>
//               <th>Price</th>
//               <th>Rating</th>
//               <th>Origin</th>
//               <th>Quantity</th>
//               <th>Action</th>
//             </tr>
//           </thead>

//           <tbody>
//             {imports.map((product, index) => (
                
//               <tr key={product._id}>
//                 <th>{index + 1}</th>
//                 <td>
//                   <div className="flex items-center gap-3">
//                     <div className="avatar">
//                       <div className="mask mask-squircle h-12 w-12">
//                         <img src={product.image} alt={product.name} />
//                       </div>
//                     </div>
//                     <div>
//                       <div className="font-bold">{product.name}</div>
//                     </div>
//                   </div>
//                 </td>
//                 <td>{product.price}</td>
//                 <td>{product.rating}</td>
//                 <td>{product.origin_country}</td>
//                 <td>{product.quantity}</td>
//                 <td>
//                   <button
//                     onClick={() => handleDeleteImports(product._id)}
//                     className="btn btn-outline btn-error btn-sm"
//                   >
//                     Remove
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {imports.length === 0 && (
//           <p className="text-center text-gray-500 mt-6">
//             No imported products found.
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default MyImports;

















// import React, { useContext, useEffect, useState } from "react";
// import { AuthContext } from "../../Contexts/AuthContext";
// import Swal from "sweetalert2";

// const MyImports = () => {
//   const { user } = useContext(AuthContext);
//   const [imports, setImports] = useState([]);

//   // Fetch imports for the logged-in user
//   useEffect(() => {
//     if (user?.email) {
//       fetch(`https://cargo-connect-server.vercel.app/imports?email=${user.email}`)
//         .then((res) => res.json())
//         .then((data) => setImports(data))
//         .catch((err) => console.error("Error fetching imports:", err));
//     }
//   }, [user?.email]);

//   // Delete an import
//   const handleDeleteImports = async (_id) => {
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "You won't be able to revert this!",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonText: "Yes, delete it!",
//     });

//     if (result.isConfirmed) {
//       try {
//         const res = await fetch(`https://cargo-connect-server.vercel.app/imports/${_id}`, {
//           method: "DELETE",
//         });

//         if (!res.ok) {
//           throw new Error(`Failed to delete import. Status: ${res.status}`);
//         }

//         const data = await res.json();

//         if (data.deletedCount > 0) {
//           Swal.fire("Deleted!", "Your product has been removed.", "success");
//           setImports(imports.filter((item) => item._id !== _id));
//         } else {
//           Swal.fire("Error", "Import not found or already deleted.", "error");
//         }
//       } catch (err) {
//         console.error("Error deleting import:", err);
//         Swal.fire("Error", "Failed to delete import. Check console.", "error");
//       }
//     }
//   };

//   return (
//     <div className="p-8">
//       <h3 className="text-2xl text-center text-secondary font-bold mb-6">
//         My Imports: {imports.length}
//       </h3>

//       <div className="overflow-x-auto">
//         <table className="table">
//           <thead>
//             <tr>
//               <th>#</th>
//               <th>Product</th>
//               <th>Price</th>
//               <th>Rating</th>
//               <th>Origin</th>
//               <th>Quantity</th>
//               <th>Action</th>
//             </tr>
//           </thead>

//           <tbody>
//             {imports.map((product, index) => (
//               <tr key={product._id}>
//                 <th>{index + 1}</th>
//                 <td>
//                   <div className="flex items-center gap-3">
//                     <div className="avatar">
//                       <div className="mask mask-squircle h-12 w-12">
//                         <img src={product.productImage} alt={product.productName} />
//                       </div>
//                     </div>
//                     <div>
//                       <div className="font-bold">{product.productName}</div>
//                     </div>
//                   </div>
//                 </td>
//                 <td>${product.priceUSD}</td>
//                 <td>{product.rating}</td>
//                 <td>{product.originCountry}</td>
//                 <td>{product.availableQuantity}</td>
//                 <td>
//                   <button
//                     onClick={() => handleDeleteImports(product._id)}
//                     className="btn btn-outline btn-error btn-sm"
//                   >
//                     Remove
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {imports.length === 0 && (
//           <p className="text-center text-gray-500 mt-6">
//             No imported products found.
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default MyImports;



import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Contexts/AuthContext";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet";

const myImports = () => {
  const { user } = useContext(AuthContext);
  const [imports, setImports] = useState([]);

  // ✅ Fetch imports for the logged-in user
  useEffect(() => {
    if (user?.email) {
      fetch(`https://cargo-connect-server.vercel.app/imports?email=${user.email}`)
        .then((res) => res.json())
        .then((data) => setImports(data))
        .catch((err) => console.error("Error fetching imports:", err));
    }
  }, [user?.email]);

  // ✅ Delete import
  const handleDeleteImports = (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This import will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://cargo-connect-server.vercel.app/imports/${_id}`, { method: "DELETE" })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              Swal.fire("Deleted!", "Your import has been removed.", "success");
              setImports((prev) => prev.filter((item) => item._id !== _id));
            }
          })
          .catch((err) => console.error("Error deleting import:", err));
      }
    });
  };

  return (
    <div className="max-w-6xl mx-auto my-10">
      <h2 className="text-3xl font-bold text-center mb-8 text-secondary">
      <Helmet>
       <title> 
     {user?.displayName
            ? `${user.displayName}'s Imports |My Import`
            : "My Imports |  My Import"}

        
        </title>
        </Helmet>
          <h1>Welcome {user?.displayName}
            
          </h1>
          My Import :
        
         ({imports.length})
      </h2>

      {imports.length === 0 ? (
        <p className="text-center text-gray-500">No imported products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {imports.map((item) => (
            <div
              key={item._id}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition p-4 rounded-xl border"
            >
              <figure className="h-48 bg-gray-100 flex justify-center items-center">
                <img
                  src={item.image || "https://via.placeholder.com/150"}
                  alt={item.name}
                  className="object-cover h-full w-full rounded-lg"
                />
              </figure>
              <div className="card-body space-y-2">
                <h3 className="text-xl font-bold text-center">{item.name}</h3>
                <p>
                  <strong>Price:</strong> ${item.price || "N/A"}
                </p>
                <p>
                  <strong>Origin Country:</strong> {item.origin_country || "N/A"}
                </p>
                <p>
                  <strong>Rating:</strong> {item.rating || "N/A"}
                </p>
                <p>
                  <strong>Available Quantity:</strong> {item.quantity || "N/A"}
                </p>

                <div className="flex justify-center mt-4">
                  <button
                    onClick={() => handleDeleteImports(item._id)}
                    className="btn btn-outline btn-error btn-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default myImports
