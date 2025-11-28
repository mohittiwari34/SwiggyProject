import {useParams} from "react-router"
import { useState,useEffect } from "react";
import MenuCard from "./menudata";
import { useSelector } from "react-redux";
import { Link } from "react-router";
export default function Restaurantmenu(){
    let {id}=useParams();
    const [RestData, setRestData] = useState([]);
    const l=useSelector((state)=>state.cart1.item);
    let totalq1=0;
    for (const item of l) {
    totalq1 += item.q1;
    }
    
    

    useEffect(()=>{
        
            async function fetchData() {
               
               const proxyServer = "https://cors-anywhere.herokuapp.com/"
               const swiggyAPI = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
               const response = await fetch(proxyServer+swiggyAPI);
               const data = await response.json();
               const tempData = data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
               const filterd=tempData.filter((mapp)=>'title' in mapp?.card?.card)

               setRestData(filterd);
            }
       
            fetchData();
           },[])
    
           //console.log(RestData);
    
        return(
          
          <div>
            <div style={{width:"full"}}>
          <Link to={`/city/delhi/${id}/search`}>
              <button style={{width:"80%",height:"50px",backgroundColor:"white",fontSize:"20px",border:" 1px solid gray",borderRadius:"24px",position:"relative",left:"125px",top:"50px"}}>Search for Dishes</button>
          </Link>
          
            </div>
          <div style={{position:"fixed",right:"40px",top:"30px"}}>
            <h1>🛒: {totalq1}</h1>
          </div>
          
            
        <div style={{position:"relative",top:"50px"}}>
          {
            RestData.map((menuItems)=><MenuCard key={menuItems?.card?.card?.title} menuItems={menuItems?.card?.card}></MenuCard>)
          }
        </div>
        </div>
    )
}