export default function SearchFood(){
    return(
        <div style={{width:"full"}}>
            <input style={{width:"80%",fontSize:"20px",height:"50px",border:"0.5px solid gray",borderRadius:"24px",position:"relative",left:"125px",top:"50px"}}className="w-full pl-10 py-4 text-2xl bg-gray-200 rounded-2xl border"  placeholder="Search here" onChange={(e)=>setFood(e.target.value)}></input>
        </div>
    )
}