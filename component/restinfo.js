
import { useState } from "react"
import { useSelector } from "react-redux";
 import{useDispatch} from "react-redux"
import { addItem,IncrementItem,DecrementItem} from "./cartslicer";


export default function RestInfo({restData}){
    
     const dispatch=useDispatch();
    const items = useSelector((state)=>state.cart1.item.find(it=>it.id===restData.id));
    
    const count = items ? items.quantity : 0;

    //console.log(count);
    console.log( restData);
    function handleAdditems(){
        
        dispatch(addItem(restData));
    }
    function handleIncrementitems(){
        
        dispatch(IncrementItem(restData));
    }
    function handleDecrementitems(){
        
        dispatch(DecrementItem(restData));
    }

    return(
        <>
        
        <div style={{width:"100%",display:"flex",justifyContent:"space-between"}}>
        <div style={{width:"70%"}}>
        <p style={{fontWeight:"bold",fontSize:"22px"}}>{restData.name}</p>
        <p style={{fontSize:"20px"}}>{"₹"+ ("defaultPrice" in restData ? restData?.defaultPrice/100:restData?.price/100)}</p>
        <span style={{color:"green"}}>{restData?.ratings?.aggregatedRating?.rating}</span>
        <span>{"("+restData?.ratings?.aggregatedRating?.ratingCountV2+")"}</span>
        <p>
                {restData?.description}
        </p>


        </div>

        <div style={{position:"relative"}}>
            <img style={{width:"216px",height:"144px"}} src={"https://media-assets.swiggy.com/swiggy/image/upload/"+restData.imageId}></img>
            {
                (count===0)?(<button style={{position:"absolute",right:"55px",top:"120px",color:"green",backgroundColor:"white",border:"1px solid gray",borderRadius:"9px",width:"100px",height:"35px"}} onClick={()=>handleAdditems()}>ADD</button>):(<div style={{position:"absolute",display:"flex",justifyContent:"space-between",right:"55px",top:"120px",color:"green",backgroundColor:"white",border:"1px solid gray",borderRadius:"9px",width:"100px",height:"35px"}}>
                    <button style={{backgroundColor:"white",border:"none",color:"green",fontSize:"20px"}} onClick={()=>handleDecrementitems()}>-</button>
                    <span style={{position:"relative",top:"8px",fontWeight:"bold"}}>{count}</span>
                    <button style={{backgroundColor:"white",border:"none",color:"green",fontSize:"20px"}} onClick={()=>handleIncrementitems()}>+</button>
                </div>)

            }
            


        </div>


        </div>
        <hr style={{marginBottom:"24px",marginTop:"4px"}}></hr>


        </>

        
        
    )

}
