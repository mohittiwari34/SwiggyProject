import { imageGridCards } from "../../FoodReview/fooddata";
import Foodcat from "./foodcat";

export default function Foodoption(){
    return(

        <div style={{display:"flex" ,flexWrap:"wrap",top:"80px",width:"100%",width:"90%",position:"relative",left:"65px"}}>{
            imageGridCards.map((fooddata)=><Foodcat key={fooddata.id} food={fooddata}></Foodcat>)

            
            
        }
        </div>
    )

}