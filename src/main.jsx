import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import RootLayout from './Layouts/RootLayout.jsx'
import Home from './Component/Home/Home.jsx'
import AllProducts from './Component/AllProducts/AllProducts.jsx'

import Register from './Component/Register/Register.jsx'
import AuthProvider from './Contexts/AuthProvider.jsx'
import Login from './Component/Login/Login.jsx'
import ProductDetails from './Component/ProductDetails/ProductDetails.jsx'
import MyImports from './Component/myImports/myImports.jsx'
import AddExport from './Component/Add Export/addExport.jsx'
import MyExport from './Component/myExports/myExports.jsx'

const router = createBrowserRouter([
{
  path:"/",
  Component:RootLayout,
  children:[
    {
      index:true,
      Component:Home
    },
    {
      path:'allProducts',
      Component:AllProducts
    },
    {
      path:'register',
      Component:Register
    },
    {
      path:'login',
      Component:Login

    },

  {
   path:'myImports',
   element:<MyImports></MyImports>
  },
  {
  path:'myExports',
  element:<MyExport></MyExport>
  },
  {
    path:'AddExport',
    element:<AddExport></AddExport>

  },


   {
  path: '/productDetails/:id',
  element: <ProductDetails />,
  // loader: ({ params }) => fetch(`https://cargo-connect-server.vercel.app/products/${params.id}`)
}

  ]
},


]);
createRoot(document.getElementById('root')).render(
  <AuthProvider>
<RouterProvider router={router} />,
  </AuthProvider>

)
