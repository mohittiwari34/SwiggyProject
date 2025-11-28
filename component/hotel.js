import { dineoutRestaurants } from "../tester1";
import Dineout from "./dineout";
export default function Hotel(){
    return(
         <div style={{display:"flex",justifyContent:"center"}}>
        <div style={{position:"relative",top:"100px",width:"1200px"}}>
            <p style={{fontWeight:"bold",fontSize:"25px"}}>Discover best restaurant on Dineout</p>
            <div style={{display:"flex",flexWrap:"wrap",justifyContent:"space-between"}}>
                {
                    dineoutRestaurants.map((rest)=><Dineout key={rest?.info.id} data={rest}></Dineout>)
                }
            </div>

        </div>
        </div>
    )

}
