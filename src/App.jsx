import Navbar from './components/Navbar'
import './App.css'
import MainPage from './components/MainPage'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MealInfo from './components/MealInfo'


function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <><Navbar/><MainPage/></>
    },
    {
      path: '/:mealid',
      element: <><Navbar/><MealInfo/></>
    }
  ])
  return (
    <>
    <RouterProvider router={router} />
    </>
  )
}

export default App
