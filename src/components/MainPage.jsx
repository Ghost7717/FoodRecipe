import React from 'react'
import { useState } from 'react';
import MealCards from './MealCards';

const MainPage = () => {
    const [meal, setMeal] = useState();
    const [search, setSearch] = useState("");
    const [msg, setMsg] = useState("");



    const searchbtn = async () => {
        if (search == "") {
            setMsg("Please enter something")
        }
        else {
            const data = await fetch(`http://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
            const fetchData = await data.json()
            setMeal(fetchData.meals)
            setMsg("")
        }
    }

    const handleInput = (e) => {
        setSearch(e.target.value)
    }
    return (
        <>
            <div className="container bg-linear-60 from-purple-400 to-red-500 max-w-full min-h-[100vh]">
                <h1 className='font-bold text-3xl text-center p-3 pt-18'>Food Recipe App</h1>
                <div className="searchbtn text-center p-2">
                    <input onChange={handleInput} className='bg-gray-50 m-3 px-4 py-2 md:w-1/4 text-xl rounded-2xl border-2' type="text" placeholder='Food Dishes' />
                    <button onClick={searchbtn} className='bg-red-700 text-xl px-5 py-2.5 text-white rounded-2xl hover:bg-red-600 cursor-pointer' >Search</button>
                </div>
                <h4 className='text-center mb-5 font-bold'>{msg}</h4>
                <MealCards detail={meal} />
            </div>
        </>
    )
}

export default MainPage
