import { PieChart, Pie, Tooltip } from "recharts";

const UserPieChart = ({ data }) => {
  return (
    <PieChart width={300} height={250}>
      <Pie data={data} dataKey="value" nameKey="name" outerRadius={80} />
      <Tooltip />
    </PieChart>
  );
};

export default UserPieChart;