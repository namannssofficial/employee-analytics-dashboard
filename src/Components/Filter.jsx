import React, { useContext } from "react";
import FilterData from "../Data/FilterData";
import { FilterDispatchContext, FilterStateContext } from "../Context/FilterContext";

const Filter = () => {
  const filterState = useContext(FilterStateContext);
  const dispatch = useContext(FilterDispatchContext);

  return (
    <section className="mb-6">
      <h2 className="mb-3 text-sm font-semibold text-slate-700">Filter</h2>

      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500">Department</label>
          <select
            value={filterState.department || "All"}
            onChange={(e) => dispatch({ type: "SET_DEPARTMENT", payload: e.target.value === "All" ? "" : e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none"
          >
            {FilterData.departments.map((dept) => (
              <option key={dept}>{dept}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500">Employment Type</label>
          <select
            value={filterState.employmentType || "All"}
            onChange={(e) => dispatch({ type: "SET_EMPLOYMENT_TYPE", payload: e.target.value === "All" ? "" : e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none"
          >
            {FilterData.employmentTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500">Work Mode</label>
          <div className="grid grid-cols-2 gap-2">
            {FilterData.workModes.map((mode) => (
              <button
                key={mode}
                onClick={() => dispatch({ type: "SET_WORK_MODE", payload: mode === "All" ? "" : mode })}
                className={filterState.workMode === mode || (!filterState.workMode && mode === "All") ? "rounded-lg border border-slate-950 bg-slate-950 px-2 py-2 text-xs font-medium text-white" : "rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs font-medium"}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500">Status</label>
          <select
            value={filterState.employmentStatus || "All"}
            onChange={(e) => dispatch({ type: "SET_EMPLOYMENT_STATUS", payload: e.target.value === "All" ? "" : e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none"
          >
            {FilterData.employmentStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500">Role Level</label>
          <select
            value={filterState.roleLevel || "All"}
            onChange={(e) => dispatch({ type: "SET_ROLE_LEVEL", payload: e.target.value === "All" ? "" : e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none"
          >
            {FilterData.roleLevels.map((level) => (
              <option key={level}>{level}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500">Location</label>
          <select
            value={filterState.location || "All"}
            onChange={(e) => dispatch({ type: "SET_LOCATION", payload: e.target.value === "All" ? "" : e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none"
          >
            {FilterData.locations.map((location) => (
              <option key={location}>{location}</option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
};

export default Filter;
