import React, { useContext } from "react";
import { ThemeMethodContext, ThemeStateContext } from "../Context/ThemeContext";

const ThemeToggle = () => {
  const { darkMode } = useContext(ThemeStateContext);
  const { toggleTheme } = useContext(ThemeMethodContext);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-700">Theme Toggle</h2>
          <p className="text-xs text-slate-500">{darkMode ? "Dark mode" : "Light mode"}</p>
        </div>
        <button
          onClick={toggleTheme}
          className={darkMode ? "relative h-8 w-14 rounded-full bg-slate-950" : "relative h-8 w-14 rounded-full bg-slate-300"}
        >
          <span className={darkMode ? "absolute right-1 top-1 h-6 w-6 rounded-full bg-white shadow" : "absolute left-1 top-1 h-6 w-6 rounded-full bg-white shadow"} />
        </button>
      </div>
    </section>
  );
};

export default ThemeToggle;
