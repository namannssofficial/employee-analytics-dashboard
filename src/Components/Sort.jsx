import React, { useContext } from "react";
import SortData from "../Data/SortData";
import { SortDispatchContext, SortStateContext } from "../Context/SortContext";

const Sort = () => {
  const sortState = useContext(SortStateContext);
  const dispatch = useContext(SortDispatchContext);

  return (
    <section className="mb-6">
      <label className="mb-2 block text-sm font-semibold text-slate-700">Sort By</label>
      <select
        value={sortState.sortBy}
        onChange={(e) => dispatch({ type: "SET_SORT", payload: e.target.value })}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none"
      >
        <option value="defaultSort">{SortData.defaultSort.label}</option>
        {Object.entries(SortData.options).map(([key, option]) => (
          <option key={key} value={key}>
            {option.label}
          </option>
        ))}
      </select>
    </section>
  );
};

export default Sort;
