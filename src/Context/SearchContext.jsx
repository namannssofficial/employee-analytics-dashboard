import React, { useState, createContext } from 'react'
import FilterData from '../data/FilterData'
export const SearchStateContext = createContext()
export const SearchMethodContext = createContext()
const SearchContext = ({ children }) => {
  const [input, setInput] = useState('')
  const searchFields = FilterData.searchFields
  const handleInput = (e) => {
    setInput(e.target.value)
  }
  const SearchData = (data, input) => {
    return data.filter(item => {
      return searchFields.some(field => {
        return item[field]
          ?.toString()
          .toLowerCase()
          .includes(input.toLowerCase())
      })
    })
  }

  return (
    <div>
      <SearchMethodContext.Provider value={{ handleInput, SearchData }}>
        <SearchStateContext.Provider value={{ input, setInput }}>
          {children}
        </SearchStateContext.Provider>
      </SearchMethodContext.Provider>
    </div>
  )
}

export default SearchContext
