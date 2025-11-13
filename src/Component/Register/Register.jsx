// import React from 'react';
// import { use } from 'react';
// import { AuthContext } from '../../Contexts/AuthContext';
// import { useNavigate} from 'react-router';

// const Register = () => {
//     const {signInWithGoogle,signInUser} = use (AuthContext);
    
//     const navigate = useNavigate();
// const handleGoogleSignIn = () =>{
//     signInWithGoogle()
//     .then(result=>{
//         console.log(result.user);
        
     
// // const newUser = {
// //     name: result.user.displayName,
// //     email: result.user.email,
// //     image: result.user.photoURL
// // }
// navigate("/"); // go to home after successful sign-in
//             });
            

// }
// const handlesignInUser= (e )=>{
//  e.preventDefault ();
// const email = e.target.email.value;
// const password = e.target.password.value;

// signInUser(email,password)
// .then ((result)=>{
//   console.log(result.user);
//   navigate("/");
// })
// .catch ((error)=>console.log("Sign-in error:",error));

// };




//     return (

//     <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-100 via-blue-50 to-pink-100 p-6">
//       <div className="card w-full max-w-md bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl p-6 border border-gray-100">
//         <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-2">
//           Create Your Account
//         </h1>
//         <p className="text-center text-gray-500 mb-8">
//      Register to unlock personalized services.
//         </p>

//         <div className="card-body space-y-4">
//           <fieldset className="space-y-3">
//             <div>
//               <label className="label text-gray-700 font-medium">Email</label>
//               <input
//                 type="email"
//                 className="input input-bordered w-full rounded-xl"
//                 placeholder="Enter your email"
//               />
//             </div>

//             <div>
//               <label className="label text-gray-700 font-medium">
//                 Password
//               </label>
//               <input
//                 type="password"
//                 className="input input-bordered w-full rounded-xl"
//                 placeholder="Enter your password"
//               />
//             </div>

//             <div className="text-right">
//               <a className="link link-hover text-sm text-cyan-900">
//                 Forgot password?
//               </a>
//             </div>

//             <button 
//             onClick={handlesignInUser}
//             className="btn bg-cyan-700 w-full rounded-full mt-2 font-semibold tracking-wide">
//               Register
//             </button>
//           </fieldset>

//           <div className="divider">or</div>

//           {/* Google Button */}
//           <button
//             onClick={handleGoogleSignIn}
//             className="btn w-full bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-full flex items-center justify-center gap-2 shadow-md"
//           >
//             <svg
//               aria-label="Google logo"
//               width="18"
//               height="18"
//               xmlns="http://www.w3.org/2000/svg"
//               viewBox="0 0 512 512"
//             >
//               <path fill="#fff" d="m0 0H512V512H0z"></path>
//               <path
//                 fill="#34a853"
//                 d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
//               ></path>
//               <path
//                 fill="#4285f4"
//                 d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
//               ></path>
//               <path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path>
//               <path
//                 fill="#ea4335"
//                 d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
//               ></path>
//             </svg>
//             Continue with Google
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;



import React, { useContext } from "react";
import { AuthContext } from "../../Contexts/AuthContext";
import { useNavigate } from "react-router";

const Register = () => {
  const {createUser, signInWithGoogle} = useContext(AuthContext);
  const navigate = useNavigate();

  // Google Sign-In
  const handleGoogleSignIn = () => {
    signInWithGoogle()
      .then((result) => {
        console.log(result.user);
        navigate("/");
      })
      .catch((error) => console.error("Google Sign-in error:", error));
  };

  // Manual Register / Sign In
  const handleCreateUser = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

   createUser(email, password)
      .then((result) => {
        console.log(result.user);
        navigate("/");
      })
      .catch((error) => console.log("Sign-in error:", error));
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-100 via-blue-50 to-pink-100 p-6">
      <div className="card w-full max-w-md bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl p-6 border border-gray-100">
        <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-2">
          Create Your Account
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Register to unlock personalized services.
        </p>

        <div className="card-body space-y-4">
          {/* ✅ Wrap inside form */}
          <form onSubmit={handleCreateUser} className="space-y-3">
            <div>
              <label className="label text-gray-700 font-medium">Email</label>
              <input
                type="email"
                name="email"
                className="input input-bordered w-full rounded-xl"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label className="label text-gray-700 font-medium">Password</label>
              <input
                type="password"
                name="password"
                className="input input-bordered w-full rounded-xl"
                placeholder="Enter your password"
                required
              />
            </div>

            <div className="text-right">
              <a className="link link-hover text-sm text-cyan-900">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="btn bg-cyan-700 w-full rounded-full mt-2 font-semibold tracking-wide"
            >
              Register
            </button>
          </form>

          <div className="divider">or</div>

          {/* Google Button */}
          <button
            onClick={handleGoogleSignIn}
            className="btn w-full bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-full flex items-center justify-center gap-2 shadow-md"
          >
            <svg
              aria-label="Google logo"
              width="18"
              height="18"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
            >
              <path fill="#fff" d="m0 0H512V512H0z"></path>
              <path
                fill="#34a853"
                d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
              ></path>
              <path
                fill="#4285f4"
                d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
              ></path>
              <path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path>
              <path
                fill="#ea4335"
                d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
              ></path>
            </svg>
            Continue with Google
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register;
