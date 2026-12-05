import React, { createContext, useContext } from "react";
import { FilterMothodContext } from "./FilterContext";
import { SearchMethodContext, SearchStateContext } from "./SearchContext";

export const StatisticsStateContext = createContext();

const StatisticsContext = ({ children }) => {
  const { FilteredEmployees } = useContext(FilterMothodContext);
  const { input } = useContext(SearchStateContext);
  const { SearchData } = useContext(SearchMethodContext);

  const employees = SearchData(FilteredEmployees, input);
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(
    (employee) => employee.employmentStatus === "Active"
  ).length;
  const totalSalary = employees.reduce(
    (total, employee) => total + employee.salary,
    0
  );
  const averageSalary = totalEmployees ? totalSalary / totalEmployees : 0;
  const totalRating = employees.reduce(
    (total, employee) => total + employee.performanceRating,
    0
  );
  const averageRating = totalEmployees ? totalRating / totalEmployees : 0;

  return (
    <StatisticsStateContext.Provider
      value={{
        totalEmployees,
        activeEmployees,
        totalSalary,
        averageSalary,
        averageRating,
      }}
    >
      {children}
    </StatisticsStateContext.Provider>
  );
};

export default StatisticsContext;
