import React, { useContext } from "react";
import { SearchMethodContext, SearchStateContext } from "../Context/SearchContext";

const Search = () => {
  const { input } = useContext(SearchStateContext);
  const { handleInput } = useContext(SearchMethodContext);

  return (
    <section className="mb-6">
      <label className="mb-2 block text-sm font-semibold text-slate-700">Search</label>
      <div className="flex overflow-hidden rounded-xl border border-slate-300 bg-white shadow-sm">
        <input
          type="text"
          value={input}
          onChange={handleInput}
          placeholder="Name, email, username, ID..."
          className="min-w-0 flex-1 px-4 py-3 text-sm outline-none placeholder:text-slate-400"
        />
      </div>
    </section>
  );
};

export default Search;
