import React, { useContext } from "react";
import { StatisticsStateContext } from "../Context/StatisticsContext";

const Statistics = () => {
  const {
    totalEmployees,
    activeEmployees,
    totalSalary,
    averageSalary,
    averageRating,
  } = useContext(StatisticsStateContext);

  return (
    <section>
      <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
        Statistics
      </p>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-sm text-slate-500">Total Employees</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-950">
            {totalEmployees}
          </h3>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-sm text-slate-500">Total Salary</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-950">
            ${totalSalary.toLocaleString()}
          </h3>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-sm text-slate-500">Average Salary</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-950">
            ${Math.round(averageSalary).toLocaleString()}
          </h3>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-sm text-slate-500">Active / Avg Rating</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-950">
            {activeEmployees} / {averageRating.toFixed(1)}
          </h3>
        </div>
      </div>
    </section>
  );
};

export default Statistics;
