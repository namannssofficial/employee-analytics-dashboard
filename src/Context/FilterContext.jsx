import React, { useReducer} from 'react'
import FilterData from '../data/FilterData'
import EmployData from '../data/EmployData'
import { createContext } from 'react'
export const FilterStateContext = createContext() 
export const FilterDispatchContext = createContext()
export const FilterMothodContext = createContext()
const FilterContext = ({ children }) => {
  const initialState = {
    department: '',
    employmentType: '',
    workMode: '',
    employmentStatus: '',
    roleLevel: '',
    location: ''
  };
  const reducer = (state, action) => {
    switch (action.type) {
      case 'SET_DEPARTMENT':
        return { ...state, department: action.payload };
      case 'SET_EMPLOYMENT_TYPE':
        return { ...state, employmentType: action.payload };
      case 'SET_WORK_MODE':
        return { ...state, workMode: action.payload };
      case 'SET_EMPLOYMENT_STATUS':
        return { ...state, employmentStatus: action.payload };
      case 'SET_ROLE_LEVEL':
        return { ...state, roleLevel: action.payload };
      case 'SET_LOCATION':
        return { ...state, location: action.payload };
      default:
        return state;
    }
  };
  const [filterState, dispatch] = useReducer(reducer, initialState);
  const FilteredEmployees = EmployData.filter((item) => {
    return (
      (filterState.department ? item.department === filterState.department : true) &&
      (filterState.employmentType ? item.employmentType === filterState.employmentType : true) &&
      (filterState.workMode ? item.workMode === filterState.workMode : true) &&
      (filterState.employmentStatus ? item.employmentStatus === filterState.employmentStatus : true) &&
      (filterState.roleLevel ? item.roleLevel === filterState.roleLevel : true) &&
      (filterState.location ? item.location === filterState.location : true)
    );
  });

  return (
    <FilterMothodContext.Provider value={{ FilteredEmployees }}>
      <FilterStateContext.Provider value={filterState}>
        <FilterDispatchContext.Provider value={dispatch}>
          {children}
        </FilterDispatchContext.Provider>
      </FilterStateContext.Provider>
    </FilterMothodContext.Provider>
  )
}

export default FilterContext
