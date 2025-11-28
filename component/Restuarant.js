import { useEffect, useState } from "react";
import Card1 from "./card";
import Shimmer from "./shimmar";

export default function Restaurant(){
    const[Restdata,setdata]=useState([]);
    useEffect(()=>{
        async function fetchdata() {
            const proxyServer="https://cors-anywhere.herokuapp.com/";
            const swiggy="https://www.swiggy.com/dapi/restaurants/list/v5?lat=25.59430&lng=85.13520&is-seo-homepage-enabled=true";
            const response=await fetch(proxyServer+swiggy);
            const data = await response.json();
            //setdata(data?.data?.cards[1]?.card?.card?.imageGridCards?.info);
            setdata(data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);

            

           // console.log("Fetched info:", data?.data?.cards[1].card?.card?.gridElements?.infoWithStyle?.restaurants);

        }
            fetchdata();
            
        
    },[])
    if(Restdata.length==0){
        return <Shimmer></Shimmer>
    }
    
    return(
        <div style={{ display: "flex", justifyContent: "center" }}>
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
      gap: "30px",
      width: "100%",
      maxWidth: "1200px", 
    }}
  >
    {Restdata.map((val) => (
      <Card1 key={val?.info?.id} val={val} />
    ))}
  </div>
</div>


    )

    }
