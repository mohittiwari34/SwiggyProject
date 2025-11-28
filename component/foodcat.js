export default function Foodcat({food}){
    return(
        <>
        <a href={food?.action.link}>
        <img  style={{height:"144px",width:"180px",}}src={"https://media-assets.swiggy.com/swiggy/image/upload/"+food?.imageId}/>
        </a>
        
        
        </>
        
    )


}