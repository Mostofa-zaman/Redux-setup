import React, { useState } from 'react'
import { decrement, increment } from './slice/countSlice'
import { useDispatch, useSelector } from 'react-redux'

const Home = () => {
    let data = useSelector((state) => state.count.value)


    let dispatch = useDispatch()
    let handleIncrement = () => {
        dispatch(increment())

    }
    let handleDecrement = () => {
        dispatch(decrement())

    }
    return (
        <>
            <div className="flex items-center justify-center mt-[200px] ">
                <div className="flex items-center space-x-6 text-3xl">

                    <button  className="text-2xl px-4 py-2 bg-blue-500 text-white rounded " onClick={handleIncrement}>+</button>
                    <div  className="text-2xl">{data}</div>
                    <button  className="text-2xl px-4 py-2 bg-red-500 text-white rounded "
                     onClick={handleDecrement}>-</button>

                </div>

            </div>
        </>
    )
}

export default Home