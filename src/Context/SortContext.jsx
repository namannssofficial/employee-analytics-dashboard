import React, { useReducer } from 'react'
import SortData from '../Data/SortData'
import EmployData from '../Data/EmployData'
import { createContext } from 'react'
export const SortMothodContext = createContext()
export const SortStateContext = createContext()
export const SortDispatchContext = createContext()
const SortContext = ({children}) => {
  const initialState = {
    sortBy: 'defaultSort'
  }

  const reducer = (state, action) => {
    switch (action.type) {
      case 'SET_SORT':
        return {
          ...state,
          sortBy: action.payload
        }

      default:
        return state
    }
  }
  const [sortState, dispatch] = useReducer(reducer, initialState)
  const sortConfig =
    sortState.sortBy === 'defaultSort'
      ? SortData.defaultSort
      : SortData.options[sortState.sortBy]
  const { key, order } = sortConfig
  const SortedEmployees = [...EmployData].sort((a, b) => {
    return typeof a[key] === 'string'
      ? order === 'asc'
        ? a[key].localeCompare(b[key])
        : b[key].localeCompare(a[key])
      : order === 'asc'
      ? a[key] - b[key]
      : b[key] - a[key]
  })

  return (
    <SortMothodContext.Provider value={{ SortedEmployees }}>
      <SortStateContext.Provider value={sortState}>
        <SortDispatchContext.Provider value={dispatch}>
          {children}
        </SortDispatchContext.Provider>
      </SortStateContext.Provider>
    </SortMothodContext.Provider>
  )
}

export default SortContext
