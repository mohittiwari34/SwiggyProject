import { Link } from "react-router"


export default function Header(){
    return(
        <>
        <div style={{ backgroundColor: '#FF5200', height: '118px', width:'100%',margin:'0px',display:"flex",position:"relative"}}>
            <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png" style={{height:'48px',width:'160px',position:"absolute",top:"30px",left:"80px"}}/>
            <div style={{display:"flex", color:"white",gap:"50px",position:"absolute",right:"90px",font:"16px",top:"30px",alignItems:"center"}}>
                <a target="_blank" href="https://www.swiggy.com/corporate/" style={{fontSize:"16px",fontWeight:"600",color:"white",cursor:"pointer",textDecoration:"none"}}>Swiggy Corporate</a>
                <a target="_blank" href="https://https://partner.swiggy.com/login#/swiggy" style={{fontSize:"16px",fontWeight:"600",color:"white",cursor:"pointer",textDecoration:"none"}}>Partner with us</a>
                <a target="_blank"  style={{fontSize:"16px",fontWeight:"600",color:"white",cursor:"pointer",height:"54px",width:"149.4px",border:"1px solid white ",borderRadius:"12px",display:"flex",alignItems:"center",justifyContent:"center",textDecoration:"none"}}>Get the App</a>
                <a target="_blank"  style={{fontSize:"16px",fontWeight:"600",color:"white",cursor:"pointer",height:"54px",width:"149.4px",border:"1px solid black ",borderRadius:"12px",display:"flex",alignItems:"center",justifyContent:"center",backgroundColor:"black",textDecoration:"none"}}>Sign in</a>


            </div>


        
        </div>
        <div style={{ backgroundColor: '#FF5200', height: '292.67px', width:'100%',margin:'0px',position:"relative"}}>
            
            <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png" style={{height:"450px",width:"250px"}}/>
            
            <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png" style={{height:"450px",width:"250px",position:"absolute",right:"0px"}}/>
            <div style={{width:"100%",height:"112px",position:"absolute",top:"40px",display:"flex"}}>
    <p style={{fontSize:"48px",color:"white",width:"70%",fontWeight:"600",position:"absolute",left:"250px",justifyContent:"center"}}>
        Order food & groceries. Discover best restaurants. Swiggy it!
    </p>
    <div style={{width:"100%",height:"112px",position:"absolute",top:"180px",left:"260px",display:"flex",gap:"8px"}}>
        <input 
            placeholder="Enter your location" 
            style={{
                height:"60px",
                width:"290px",
                borderRadius:"8px",
                border:"1px solid #ccc",
                padding:"0 15px",
                fontSize:"16px",
                outline:"none",
            }} 
        />
        <input 
            placeholder="Search for restaurant, item or more" 
            style={{
                height:"60px",
                width:"420px",
                borderRadius:"8px",
                border:"1px solid #ccc",
                padding:"0 15px",
                fontSize:"16px",
                outline:"none",
            }} 
        />
    </div>
</div>

            

        </div>
        <div style={{height:"380px",width:"100%",backgroundColor:"#FF5200",display:"flex",justifyContent:"center"}}>
            <div style={{position:"relative",top:"40px"}}>
            <Link to="/restaurant">
            <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/faa6d07d-e43c-4aa1-90d8-eda6c14e467d_Food2BU.png" style={{width:"490px",height:"303px"}}/>
            </Link>
            <a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1">
            <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png" style={{width:"400px",height:"303px"}}/>
            </a>
            </div>
        </div>
        </>
        
    )
}