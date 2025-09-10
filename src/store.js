import { configureStore } from '@reduxjs/toolkit'
import  countSlice  from './components/slice/countSlice'

export const store = configureStore({
  reducer: {

    count:countSlice
  },
})