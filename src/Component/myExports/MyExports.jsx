// import React, { useContext, useEffect, useState } from "react";
// import { AuthContext } from "../../Contexts/AuthContext";

// const MyExport = () => {
//   const { user } = useContext(AuthContext);
//   const [exports, setExports] = useState([]);

//   useEffect(() => {
//     if (user?.email) {
//       fetch(`https://cargo-connect-server.vercel.app/exports?email=${user.email}`)
//         .then((res) => res.json())
//         .then((data) => setExports(data))
//         .catch((err) => console.error(err));
//     }
//   }, [user]);

//   return (
//     <div className="max-w-5xl mx-auto my-10">
//       <h2 className="text-3xl font-bold text-center mb-6">My Exports</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {exports.map((item) => (
//           <div key={item._id} className="card bg-base-100 shadow-xl p-4">
//             <h3 className="text-xl font-bold">{item.productName}</h3>
//             <p><strong>Quantity:</strong> {item.quantity}</p>
//             <p><strong>By:</strong> {item.name}</p>
//             <p><strong>Email:</strong> {item.email}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default MyExport;

import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Contexts/AuthContext";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet";

const MyExport = () => {
  const { user } = useContext(AuthContext);
  const [exports, setExports] = useState([]);

  // Fetch exports of logged-in user
//   useEffect(() => {
//     if (user?.email) {
//       fetch(`https://cargo-connect-server.vercel.app/exports`)
//         .then((res) => res.json())
//         .then((data) => 
//             setExports(data))
//         .catch((err) => console.error("Error fetching exports:", err));
//     }
//   }, [user?.email]);


useEffect(() => {
  fetch("https://cargo-connect-server.vercel.app/exports")
    .then(res => res.json())
    .then(data => {
      const userExports = data.filter(exp => exp.email === user.email);
      setExports(userExports);
    });
}, [user?.email]);









  // Delete export
  const handleDeleteExport = (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This export will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://cargo-connect-server.vercel.app/exports/${_id}`, { method: "DELETE" })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              Swal.fire("Deleted!", "Your export has been removed.", "success");
              setExports(exports.filter((item) => item._id !== _id));
            }
          })
          .catch((err) => console.error("Error deleting export:", err));
      }
    });
  };

  // Update export (example — you can later make a modal form)
  const handleUpdateExport = (_id) => {
    Swal.fire({
      title: "Update Quantity",
      input: "number",
      inputLabel: "Enter new available quantity",
      inputPlaceholder: "New quantity",
      showCancelButton: true,
      confirmButtonText: "Update",
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        fetch(`https://cargo-connect-server.vercel.app/exports/${_id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ quantity: result.value }),
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.modifiedCount > 0) {
              Swal.fire("Updated!", "Quantity updated successfully.", "success");
              // Update state locally
              setExports((prev) =>
                prev.map((exp) =>
                  exp._id === _id ? { ...exp, quantity: result.value } : exp
                )
              );
            }
          })
          .catch((err) => console.error("Error updating export:", err));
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
          <h1>Showing Your Exports {user?.displayName}
            
          </h1>
          My Exports :
        
         ({exports.length})
      </h2>

      {exports.length === 0 ? (
        <p className="text-center text-gray-500">No exports found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {exports.map((item) => (
            <div
              key={item._id}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition p-4 rounded-xl border"
            >
              <figure className="h-48 bg-gray-100 flex justify-center items-center">
                <img
                  src={item.productImage || "https://via.placeholder.com/150"}
                  alt={item.productName}
                  className="object-cover h-full w-full rounded-lg"
                />
              </figure>
              <div className="card-body space-y-2">
                <h3 className="text-xl font-bold text-center">
                  {item.productName}
                </h3>
                <p><strong>Price:</strong> ${item.price || "N/A"}</p>
                <p><strong>Origin Country:</strong> {item.origin_country || "N/A"}</p>
                <p><strong>Rating:</strong> {item.rating || "N/A"}</p>
                <p><strong>Available Quantity:</strong> {item.quantity}</p>

                <div className="flex justify-between mt-4">
                  <button
                    onClick={() => handleDeleteExport(item._id)}
                    className="btn btn-outline btn-error btn-sm"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => handleUpdateExport(item._id)}
                    className="btn btn-outline btn-info btn-sm"
                  >
                    Update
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

export default MyExport;
