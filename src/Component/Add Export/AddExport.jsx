
import React, { useContext } from "react";
import { AuthContext } from "../../Contexts/AuthContext";
import Swal from "sweetalert2";

const AddExport = () => {
  const { user } = useContext(AuthContext);
  console.log(user);

  const handleExportSubmit = (e) => {
    e.preventDefault();
    const form = e.target;

    // Export data
    const exportData = {
      // name: form.name.value,
      productName: form.productName.value,
      productImage: form.productImage.value,
      email: form.email.value,
      quantity: form.quantity.value,
      price:form.price.value,
      originCounty:form.originCounty.value,
      Rating:form.Rating.value,


      createdAt: new Date(), 
    
    };

    console.log("Export Data:", exportData);

  
    fetch("https://cargo-connect-server.vercel.app/exports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(exportData),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        Swal.fire("Success!", "Your export has been added successfully.", "success");
        form.reset();
      })
      .catch((err) => {
        console.error(err);
        Swal.fire("Error!", "Failed to add export.", "error");
      });
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-base-100 shadow-2xl rounded-md my-20">
      <h2 className="text-2xl font-bold mb-4 text-center">Add Export</h2>
      <form onSubmit={handleExportSubmit}>
        <fieldset className="fieldset space-y-3">

          {/* Email */}
          <label className="label">Email</label>
          <input
            type="email"
            className="input w-full"
            name="email"
            readOnly
            defaultValue={user?.email}
          />
          <label className="label"> Add Image</label>
          <input
          type="text"
          className="input w-fit"
          name ="productImage"
></input>
          {/* Product Name */}
          <label className="label">Product Name</label>
          <input
            type="text"
            className="input w-full"
            name="productName"
            placeholder="Enter product name"
            required
          />

          {/* Quantity */}
          <label className="label">Quantity</label>
          <input
            type="number"
            className="input w-full"
            name="quantity"
            placeholder="Enter quantity"
            required
          />
          <label className="label">Price</label>
          <input
            type="number "
             step="any"
            className="input w-full"
            name="price"
            placeholder="Enter price"
            
          />
              <label className="label">Origin Country</label>
          <input
            type="text"
            className="input w-full"
            name="originCounty"
            placeholder="Enter originCounty"
            required
          />
               <label className="Rating"></label>
          <input
            type="number"
              step="any"
            className="input w-full"
            name="Rating"
            placeholder="Enter rating"
            required
          />


          <button type="submit" className="btn btn-neutral w-full mt-4">
            Add Export
          </button>
        </fieldset>
      </form>
    </div>
  );
};

export default AddExport;
