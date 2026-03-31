import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

const CategoryChart = ({ data }) => {
  return (
    <BarChart width={400} height={250} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="sales" />
    </BarChart>
  );
};

export default CategoryChart;