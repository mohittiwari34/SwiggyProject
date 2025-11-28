import { configureStore } from "@reduxjs/toolkit";
import reducer1 from "./cartslicer";

export const store=configureStore({
    reducer:{
        cart1:reducer1
    }
})