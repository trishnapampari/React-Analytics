const StatsCard = ({ title, value }) => {
    return (
      <div style={{ padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
        <h4>{title}</h4>
        <h2>{value}</h2>
      </div>
    );
  };
  
  export default StatsCard;