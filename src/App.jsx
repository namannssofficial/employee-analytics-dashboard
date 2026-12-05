import React, { useContext } from "react";
import RightPanel from "./Components/RightPanel";
import LeftPanel from "./Components/LeftPanel";
import SearchContext from "./Context/SearchContext";
import FilterContext from "./Context/FilterContext";
import SortContext from "./Context/SortContext";
import ThemeContext, { ThemeStateContext } from "./Context/ThemeContext";
import StatisticsContext from "./Context/StatisticsContext";

const DashboardLayout = () => {
  const { darkMode } = useContext(ThemeStateContext);

  return (
    <div className={darkMode ? "min-h-screen bg-slate-950 p-4 text-slate-100 md:p-6" : "min-h-screen bg-slate-100 p-4 text-slate-900 md:p-6"}>
      <div className="mx-auto grid min-h-[calc(100vh-32px)] max-w-7xl grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl md:min-h-[calc(100vh-48px)] lg:grid-cols-[320px_1fr]">
        <LeftPanel />
        <RightPanel />
      </div>
    </div>
  );
};

const App = () => {
  return (
    <ThemeContext>
      <SearchContext>
        <FilterContext>
          <SortContext>
            <StatisticsContext>
              <DashboardLayout />
            </StatisticsContext>
          </SortContext>
        </FilterContext>
      </SearchContext>
    </ThemeContext>
  );
};

export default App;
