import React, { useContext } from "react";
import { FilterMothodContext } from "../Context/FilterContext";
import { SearchMethodContext, SearchStateContext } from "../Context/SearchContext";
import { SortMothodContext } from "../Context/SortContext";

const EmployCard = () => {
  const { FilteredEmployees } = useContext(FilterMothodContext);
  const { input } = useContext(SearchStateContext);
  const { SearchData } = useContext(SearchMethodContext);
  const { SortedEmployees } = useContext(SortMothodContext);

  const filteredEmployeeIds = FilteredEmployees.map((employee) => employee.id);
  const sortedFilteredEmployees = SortedEmployees.filter((employee) =>
    filteredEmployeeIds.includes(employee.id)
  );
  const employees = SearchData(sortedFilteredEmployees, input);

  return (
    <section>
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Employee Card
          </p>
          <h2 className="text-3xl font-bold text-slate-950">Team Overview</h2>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        {employees.map((employee) => (
          <article
            key={employee.id}
            className="rounded-xl border border-slate-200 p-4 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <img
                src={employee.image}
                alt={employee.name}
                className="h-14 w-14 rounded-full object-cover"
              />
              <div>
                <h3 className="font-bold text-slate-950">{employee.name}</h3>
                <p className="text-sm text-slate-500">{employee.designation}</p>
                <p className="text-xs text-slate-400">
                  {employee.employeeCode} | {employee.username}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-1 text-xs text-slate-500">
              <p>{employee.email}</p>
              <p>{employee.phone}</p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <p>
                <span className="block text-xs text-slate-500">Department</span>
                {employee.department}
              </p>
              <p>
                <span className="block text-xs text-slate-500">Salary</span>$
                {employee.salary.toLocaleString()}
              </p>
              <p>
                <span className="block text-xs text-slate-500">Mode</span>
                {employee.workMode}
              </p>
              <p>
                <span className="block text-xs text-slate-500">Rating</span>
                {employee.performanceRating}
              </p>
              <p>
                <span className="block text-xs text-slate-500">Status</span>
                {employee.employmentStatus}
              </p>
              <p>
                <span className="block text-xs text-slate-500">Type</span>
                {employee.employmentType}
              </p>
              <p>
                <span className="block text-xs text-slate-500">Level</span>
                {employee.roleLevel}
              </p>
              <p>
                <span className="block text-xs text-slate-500">Location</span>
                {employee.location}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default EmployCard;
