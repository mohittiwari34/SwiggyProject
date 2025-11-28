import { useState } from "react"
import RestInfo from "./restinfo";

export default function MenuCard({menuItems}){
    const [filter, setFilter] = useState("all");
    const[isOpen,setIsOpen]=useState(true);
    if("categories" in menuItems){
        return(
            <div style={{width:"900px"}}>
            <p style={{fontSize:"20px",fontWeight:"bold",marginBottom:"5px"}}>{menuItems.title}</p>
            <div>
                {
                    menuItems?.categories?.map((items)=> <MenuCard key={items?.title} menuItems={items}></MenuCard>)
                }
            </div>
            </div>
        )
    }


    if(!isOpen){
        return(
        <div style={{width:"900px",position:"relative",left:"170px"}}>
            <div style={{display:"flex",justifyContent:"space-between"}}>
            <p style={{fontSize:"20px",fontWeight:"bold",marginBottom:"5px"}}>{menuItems.title}</p>
            <button style={{fontWeight:"bold",fontSize:"20px",height:"30px",backgroundColor:"white",border:"none"}} onClick={()=>setIsOpen(!isOpen)}>{isOpen?"^":"⌄"}</button>
            </div>
            
            <div style={{backgroundColor:"gray",height:"20px",marginTop:"8px",marginBottom:"8px"}}></div>



        </div>
    )
    

    }
    const filteredItems = menuItems?.itemCards?.filter((items) => {
    const info = items?.card?.info;   
    if (!info) return false;          

    if (filter === "veg") return info.isVeg === 1;      
    if (filter === "nonveg") return info.isVeg !== 1;   
    return true; 
  });


    return(
        <>
        <div style={{ margin: "10px 0" }}>
        <button onClick={() => setFilter("veg")}>Veg</button>
        <button onClick={() => setFilter("nonveg")}>Non-Veg</button>
        <button onClick={() => setFilter("all")}>All</button>
      </div>
        <div style={{width:"900px",position:"relative",left:"170px"}}>
            <div style={{display:"flex",justifyContent:"space-between"}}>
            <p style={{fontSize:"20px",fontWeight:"bold",marginBottom:"5px"}}>{menuItems.title}</p>
            <button style={{fontWeight:"bold",fontSize:"20px",height:"30px",backgroundColor:"white",border:"none"}} onClick={()=>setIsOpen(!isOpen)}>{isOpen?"^":"⌄"}</button>
            </div>
            <div>
          {filteredItems?.map((items) => (
            <RestInfo key={items?.card?.info?.id} restData={items?.card?.info} />
          ))}
        </div>
            <div style={{backgroundColor:"gray",height:"20px",marginTop:"8px",marginBottom:"8px"}}></div>



        </div>
        </>
    )

}