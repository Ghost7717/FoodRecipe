import React from 'react'
import { useState } from 'react';
import { useParams } from 'react-router-dom';

const MealInfo = () => {
    const {mealid} = useParams()
    const [getInfo, setGetInfo] = useState();

    const getData = async () =>{
        const d = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealid}`)
        const infoData = await d.json()
        console.log(infoData.meals[0])
        setGetInfo(infoData.meals[0])
    }
    if(getInfo != ""){
        getData()
    }

  return (
    <>
    <div className='bg-linear-60 from-purple-400 to-red-500 min-h-[95vh] flex'>
       {!getInfo ? <div className='m-7'>Data Not Found</div> : <div className='flex gap-3 justify-center items-center'> <img className='w-1/3 rounded-3xl m-5 shadow-md/30 hover:shadow-md/50' src={getInfo.strMealThumb}/>
        <div className=''>
            <h1 className='text-3xl font-bold my-4'>Recipe Details</h1>
            <button className='bg-red-700 px-4 py-2 text-white rounded-xl text-xl flex justify-center items-center'>{getInfo.strMeal}</button>
            <h3 className='font-bold text-xl my-3'>Instruction's</h3>
            <p className='w-[90%]'>{getInfo.strInstructions}</p>
        </div>
        </div> }
       
    </div>
    </>
  )
}

export default MealInfo
