import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

const RevenueChart = ({ data }) => {
  return (
    <LineChart width={400} height={250} data={data}>
      <XAxis dataKey="date" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="revenue" />
    </LineChart>
  );
};

export default RevenueChart;