import {
    kpiData,
    revenueData,
    categoryData,
    userDistribution,
    topProducts,
  } from "./mockData";
  
  export const fetchDashboardData = () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          kpiData,
          revenueData,
          categoryData,
          userDistribution,
          topProducts,
        });
      }, 800);
    });
  };