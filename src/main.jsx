import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import LoginPage from './Pages/login'
import RegisterPage from './Pages/register'
import ErrorPage from './Pages/error'
import ProductPage from './Pages/product'

const router = createBrowserRouter([
  { path: "/",
    element: <div>Hello World</div>,
    errorElement: <ErrorPage></ErrorPage>
  },
  { path: "/login",
    element: <LoginPage></LoginPage>
  },
  { path: "/register",
    element: <RegisterPage></RegisterPage>
  },
  { path: "/product",
    element: <ProductPage/>
  },
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
