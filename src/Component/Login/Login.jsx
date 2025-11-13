// import React, { use } from 'react';
// import { AuthContext } from '../../Contexts/AuthContext';
// import { useNavigate } from 'react-router';

// const Login = () => {
//     const {signInWithGoogle, signInUser} = use (AuthContext);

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
//   const handleSignInUser = (e) => {
//     e.preventDefault();
//     const form = e.target;
//     const email= form.email.value;
//     const password = form.password.value;

//    signInUser(email, password)
//       .then((result) => {
//         console.log(result.user);
//         navigate("/");
//       })
//       .catch((error) => console.log("Sign-in error:", error));
//   };





//     return (

//     <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-100 via-blue-50 to-pink-100 p-6">
//       <div className="card w-full max-w-md bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl p-6 border border-gray-100">
//         <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-2">
//           Create Your Account
//         </h1>
//         {/* <p className="text-center text-gray-500 mb-6">
//           Join our global community of smart traders and import-export partners.
//         </p> */}

//         <div className="card-body space-y-4">
//           <fieldset
//           onSubmit={handleSignInUser}
//           className="space-y-3">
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
//               <a className="link link-hover text-sm text-blue-600">
//                 Forgot password?
//               </a>
//             </div>

//             <button
//             onClick={handleSignInUser}
//             className="btn bg-cyan-700  w-full rounded-full mt-2 font-semibold tracking-wide">
//             Login
//             </button>
//           </fieldset>

//           <div className="divider">or</div>

      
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
// };;

// export default Login;
//real

// import React, { useContext } from 'react';
// import { AuthContext } from '../../Contexts/AuthContext';
// import { useNavigate } from 'react-router';

// const Login = () => {
//   const { signInWithGoogle, signInUser } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleGoogleSignIn = () => {
//     signInWithGoogle()
//       .then((result) => {
//         console.log(result.user);
//         navigate('/'); // go to home after successful sign-in
//       })
//       .catch((error) => console.log('Google sign-in error:', error));
//   };

//   const handleSignInUser = (e) => {
//     e.preventDefault();
//     const form = e.target;
//     const email = form.email.value;
//     const password = form.password.value;

//     signInUser(email, password)
//       .then((result) => {
//         console.log(result.user);
//         navigate('/');
//       })
//       .catch((error) => console.log('Sign-in error:', error));
//   };

//   return (
//     <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-100 via-blue-50 to-pink-100 p-6">
//       <div className="card w-full max-w-md bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl p-6 border border-gray-100">
//         <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-2">
//           Login to Your Account
//         </h1>

//         <div className="card-body space-y-4">
//           <form onSubmit={handleSignInUser} className="space-y-3">
//             <div>
//               <label className="label text-gray-700 font-medium">Email</label>
//               <input
//                 type="email"
//                 name="email"
//                 className="input input-bordered w-full rounded-xl"
//                 placeholder="Enter your email"
//                 required
//               />
//             </div>

//             <div>
//               <label className="label text-gray-700 font-medium">Password</label>
//               <input
//                 type="password"
//                 name="password"
//                 className="input input-bordered w-full rounded-xl"
//                 placeholder="Enter your password"
//                 required
//               />
//             </div>

//             <div className="text-right">
//               <a className="link link-hover text-sm text-blue-600">Forgot password?</a>
//             </div>

//             <button
//               type="submit"
//               className="btn bg-cyan-700 w-full rounded-full mt-2 font-semibold tracking-wide"
//             >
//               Login
//             </button>
//           </form>

//           <div className="divider">or</div>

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

// export default Login;

import React, { useContext, useState } from "react";
import { AuthContext } from "../../Contexts/AuthContext";
import { useNavigate } from "react-router";

const Login = () => {
  const { signInUser, signInWithGoogle } = useContext(AuthContext);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Handle Email/Password Login
  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signInUser(email, password)
      .then((result) => {
        console.log("Logged in:", result.user);
        form.reset();
        navigate("/"); // redirect to home
      })
      .catch((err) => {
        console.error("Login error:", err.message);
        setError("Invalid email or password. Please try again.");
      });
  };

  // Handle Google Login
  const handleGoogleLogin = () => {
    setError("");
    signInWithGoogle()
      .then((result) => {
        console.log("Google login success:", result.user);
        navigate("/");
      })
      .catch((err) => {
        console.error("Google sign-in error:", err.message);
        setError("Google sign-in failed. Try again.");
      });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-100 via-cyan-50 to-purple-100 p-6">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-8 border border-gray-100">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
         Login Now 
        </h2>

        {error && (
          <p className="text-center text-red-600 bg-red-50 py-2 mb-4 rounded-lg">
            {error}
          </p>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="Enter your email"
              className="input input-bordered w-full rounded-xl"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              placeholder="Enter your password"
              className="input input-bordered w-full rounded-xl"
            />
          </div>

          <div className="text-right">
            <a href="#" className="text-sm text-cyan-700 hover:underline">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            className="btn bg-cyan-700 hover:bg-cyan-800 text-white w-full rounded-full font-semibold tracking-wide"
          >
            Login
          </button>
        </form>

        <div className="divider">or</div>

        <button
          onClick={handleGoogleLogin}
          className="btn w-full bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-full flex items-center justify-center gap-2 shadow-sm"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 512 512"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path fill="#fff" d="M0 0h512v512H0z" />
            <path
              fill="#34a853"
              d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
            />
            <path
              fill="#4285f4"
              d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
            />
            <path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73" />
            <path
              fill="#ea4335"
              d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
            />
          </svg>
          Continue with Google
        </button>

        <p className="text-center text-gray-600 mt-6">
          Don’t have an account?{" "}
          <a href="/register" className="text-cyan-700 font-semibold hover:underline">
            Register
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
