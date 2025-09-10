import React from 'react'
import { useSelector } from 'react-redux'

const Banner = () => {

  let data = useSelector((state) => state.count.value)
  return (
    <div className="flex flex-col  inline-block gap-3 text-[50px] mt-[30px] ml-[500px] items-center justify-center  space-y-6"> Final value: <span className="ml-2">{data}</span></div>
  )
}

export default Banner