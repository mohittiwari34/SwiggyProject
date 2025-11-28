import { Link } from "react-router";

export default function Card1({ val }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        overflow: "hidden",
        backgroundColor: "white",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        width: "220px",   
        minHeight: "240px", 
      }}
    >
      <Link to={`/city/delhi/${val?.info?.id}`} style={{ flexShrink: 0 }}>
        <img
          src={`https://media-assets.swiggy.com/swiggy/image/upload/${val?.info?.cloudinaryImageId}`}
          alt={val?.info?.name}
          style={{
            width: "100%",
            height: "130px", 
            objectFit: "cover",
          }}
        />
      </Link>

      <div
        style={{
          padding: "10px",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <p
          style={{
            fontSize: "15px",
            fontWeight: "600",
            marginBottom: "6px",
            lineHeight: "1.2",
          }}
        >
          {val?.info?.name}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: "13px",
              fontWeight: "500",
              color: "#333",
            }}
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/1828/1828884.png"
              alt="star"
              style={{ width: "13px", height: "13px", marginRight: "4px" }}
            />
            {val?.info?.avgRating}
          </span>
          <span style={{ fontSize: "12px", fontWeight: "500", color: "#666" }}>
            {val?.info?.sla?.slaString}
          </span>
        </div>
      </div>
    </div>
  );
}
