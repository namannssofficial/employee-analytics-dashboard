import React from "react";
import Filter from "./Filter";
import Sort from "./Sort";
import Search from "./Search";
import ThemeToggle from "./ThemeToggle";

const LeftPanel = () => {
  return (
    <aside className="border-b border-slate-200 bg-slate-50 p-5 lg:border-b-0 lg:border-r">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Dashboard</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-950">Employee Manager</h1>
      </div>

      <Search />
      <Filter />
      <Sort />
      <ThemeToggle />
    </aside>
  );
};

export default LeftPanel;
