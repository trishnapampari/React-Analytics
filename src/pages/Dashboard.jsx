import Layout from "../components/layout/Layout";
import StatsCard from "../components/dashboard/StatsCard";
import RevenueChart from "../components/dashboard/RevenueChart";
import CategoryChart from "../components/dashboard/CategoryChart";
import UserPieChart from "../components/dashboard/UserPieChart";
import TopProductsTable from "../components/dashboard/TopProductsTable";
import { useDashboardData } from "../hooks/useDashboardData";

const Dashboard = () => {
  const { data, loading } = useDashboardData();

  if (loading) return <p>Loading...</p>;

  return (
    <Layout>
      {/* KPI */}
      <div style={{ display: "flex", gap: "10px" }}>
        <h4>Statistics</h4>
        <StatsCard title="Revenue" value={data.kpiData.revenue} />
        <StatsCard title="Users" value={data.kpiData.users} />
        <StatsCard title="Orders" value={data.kpiData.orders} />
      </div>

      {/* Charts */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div>
          <h4>Line Chart</h4>
          <RevenueChart data={data.revenueData} />
        </div>
        <div>
          <h4>Bar Chart</h4>
          <CategoryChart data={data.categoryData} />
        </div>
        <div>
          <h4>Pie Chart</h4>
          <UserPieChart data={data.userDistribution} />
        </div>
      </div>

      {/* Table */}
      <div style={{ marginTop: "20px" }}>
        <TopProductsTable data={data.topProducts} />
      </div>
    </Layout>
  );
};

export default Dashboard;