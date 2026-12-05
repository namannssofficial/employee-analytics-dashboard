import React from "react";
import employees from '../Data/EmployData.js'

const HSalaryEmp = () => {
  const highestSalaryEmployee = employees.sort((a, b) => b.salary - a.salary)[0];

  return (
    <section className="rounded-xl border border-slate-200 p-5">
      <p className="text-sm text-slate-500">Highest Salary Employee</p>
      {highestSalaryEmployee ? (
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-xl font-bold text-slate-950">
              {highestSalaryEmployee.name}
            </h3>
            <p className="text-sm text-slate-500">
              {highestSalaryEmployee.employeeCode} | {highestSalaryEmployee.designation} |{" "}
              {highestSalaryEmployee.department}
            </p>
            <p className="text-sm text-slate-500">
              {highestSalaryEmployee.email} | {highestSalaryEmployee.location}
            </p>
          </div>
          <p className="text-2xl font-bold text-slate-950">
            ${highestSalaryEmployee.salary.toLocaleString()}
          </p>
        </div>
      ) : (
        <p className="mt-3 text-sm text-slate-500">No employee found.</p>
      )}
    </section>
  );
};

export default HSalaryEmp;
