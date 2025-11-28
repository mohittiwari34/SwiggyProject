export default function Dineout({ data }) {
    console.log(data.info.id);
    const c=data?.info?.id;
  return (
    <a href={`https://www.swiggy.com/restaurants/${c}/dineout`} style={{textDecoration:"none"}}>
    <div
      style={{
        position: "relative",
        width: "328px",
        border: "1px solid #ddd",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ position: "relative" }}>
        <img
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/" +
            data?.info?.mediaFiles[0]?.url
          }
          alt={data?.info?.name}
          style={{ width: "100%", height: "180px", objectFit: "cover" }}
        />
      </div>

      <div style={{ padding: "12px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <p style={{ fontSize: "18px", fontWeight: "bold", margin: 0 ,textDecoration:"none"}}>
            {data?.info?.name}
          </p>
          <span
            style={{
              background: "#28a745",
              color: "white",
              fontSize: "14px",
              fontWeight: "600",
              borderRadius: "6px",
              padding: "2px 6px",
            }}
          >
            ⭐ {data?.info?.rating?.value}
          </span>
        </div>

        <p style={{ margin: "6px 0", color: "gray", fontSize: "14px" }}>
          {data?.info?.cuisine?.join(" • ")}
        </p>
        <p style={{ margin: "6px 0", fontSize: "14px" }}>
          {data?.info?.costForTwo} for two • {data?.info?.distance} km
        </p>
        <p style={{ margin: "6px 0", fontSize: "13px", color: "#555" }}>
          {data?.info?.locality}
        </p>

        <div
          style={{
            background: "#f3f3f3",
            display: "inline-block",
            padding: "4px 8px",
            borderRadius: "6px",
            fontSize: "12px",
            margin: "6px 0",
          }}
        >
          📅 Table booking
        </div>

        <div
          style={{
            marginTop: "10px",
            background: "#e6f4ea",
            padding: "8px",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: "600",
            color: "#137333",
          }}
        >
          Flat 20% off on pre-booking + more
        </div>
        <div
          style={{
            marginTop: "6px",
            background: "#f1f3f4",
            padding: "6px",
            borderRadius: "8px",
            fontSize: "13px",
            color: "#444",
          }}
        >
          Up to 10% off with bank offers
        </div>
      </div>
    </div>
    </a>
  );
}
