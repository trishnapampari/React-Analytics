const TopProductsTable = ({ data }) => {
    return (
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Product</th>
            <th>Sales</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.sales}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  };
  
  export default TopProductsTable;