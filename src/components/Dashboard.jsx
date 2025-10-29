import React from "react";
import DataGrid from "./DataGrid";
import employeesData from "../data/employees.json";

const Dashboard = () => {
  const { employees } = employeesData;
  console.log('Employees data:', employees);

  return (
    <div className="min-h-screen flex flex-col">
      <h1 className="text-3xl font-semibold text-gray-800 h-[10vh] flex items-center justify-center bg-gray-100">
        Company Employee Dashboard
      </h1>
      <div className="bg-white shadow-lg rounded-2xl h-[90vh]">
        <DataGrid rowData={employees} />
      </div>
    </div>
  );
};

export default Dashboard;