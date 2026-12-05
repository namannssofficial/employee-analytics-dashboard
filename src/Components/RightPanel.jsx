import React from "react";
import EmployCard from "./EmployCard";
import Statistics from "./Statistics";
import HSalary from "./HSalaryEmp";
const RightPanel = () => {
  return (
    <main className="space-y-6 bg-white p-5 md:p-8">
      <EmployCard />
      <Statistics />
      <HSalary />
    </main>
  );
};

export default RightPanel;
