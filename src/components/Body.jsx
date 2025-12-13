import React from 'react'
import Login from './Login'
import Browse from './Browse'
import { createBrowserRouter, Router } from 'react-router-dom'
import { RouterProvider } from 'react-router-dom'
import BasePage from './BasePage'

const Body = () => {

  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <BasePage />
    },

    {
      path: "/browse",
      element: <Browse/>
    }

  ])
  

  return (
    <div className='bg-black flex flex-col  justify-center items-center w-full h-screen'>
        <RouterProvider router={appRouter}/> 
    </div>
  )
}

export default Body