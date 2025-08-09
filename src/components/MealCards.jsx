import React from 'react'
import { NavLink } from 'react-router-dom';

const MealCards = ({ detail }) => {
  
    return (
        <div className='cards flex justify-center flex-wrap'>
            {!detail? <div className=''>No item Display</div>: detail.map((item) => {
                return <div className='shadow-md md:w-1/4 m-7 hover:shadow-xl/10 rounded-2xl bg-white'>
                    <img className='rounded-t-2xl w-full' src={item.strMealThumb}/>
                    <h1 className='text-center ms:text-xl font-bold m-2'>{item.strMeal}</h1>
                    <NavLink to={`/${item.idMeal}`}><button className='bg-red-700 px-4 py-2 rounded-2xl text-white w-full hover:bg-red-600 mt-1 cursor-pointer'>Recipe</button></NavLink>
                </div>
                }
            )}
            
        </div>
    )
}
export default MealCards
