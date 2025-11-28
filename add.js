import React from "react";
import ReactDOM from "react-dom/client"
import Header from "./component/header";
import { useEffect } from "react";
import Foodoption from "./component/foodoption";
import Hotel from "./component/hotel";
import Restaurant from "./component/Restuarant";
import Home from "./component/home";
import { BrowserRouter, Routes, Route } from "react-router";
import Restaurantmenu from "./component/Restaurantmenu";
import SearchFood from "./component/searchfood";
import { store } from "./component/store";
import { Provider } from "react-redux";
//import { Provider } from "react-redux";


function App(){
    useEffect(() => {
        // Ensure no unwanted scrollbars or white space
        document.body.style.margin = '0';
        document.body.style.padding = '0';
        document.body.style.overflowX = 'hidden';
    }, []);
    
    return(
        <>
        <Provider store={store}>
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home></Home>}></Route>
            <Route path="/restaurant" element={<Restaurant></Restaurant>}></Route>
            <Route path="/city/delhi/:id" element={<Restaurantmenu></Restaurantmenu>}></Route>
            <Route path="/city/delhi/:id/search" element={<SearchFood></SearchFood>}></Route>
            <Route path="/restaurants/:id/dineout"></Route>
        </Routes>
        
        
        </BrowserRouter>
        </Provider>

        </>
    )
}
ReactDOM.createRoot(document.getElementById('root')).render(<App></App>);