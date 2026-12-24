import { setQuery } from "../../REDUX/search_slice";
import { useDispatch } from "react-redux";
import { useState } from "react";

const SearchBar = () => {
  const dispatch = useDispatch();
  const [text, setText] = useState('');

  function submitHandler(e) {
    e.preventDefault();
    if (text.trim()) {
      dispatch(setQuery(text));
      setText('');
    }
  }

  const handleFilterClick = (category) => {
    dispatch(setQuery(category));
  };

  return (
    <div className="w-full bg-zinc-950 py-8 px-3 md:px-12 flex flex-col items-center justify-center border-b border-zinc-800">
      
      {/* Heading & Info (Wide View) */}
      <div className="w-full max-w-5xl text-center mb-8">
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-3">
          The best free stock photos & videos
        </h1>
        <p className="text-gray-400 text-sm md:text-base">
          Explore high-resolution media shared by creators.
        </p>
      </div>

      
      <form 
        onSubmit={submitHandler} 
        className="w-full max-w-4xl flex items-center bg-zinc-900 border border-zinc-800 rounded-2xl p-2.5 shadow-2xl focus-within:border-indigo-500 transition"
      >
        <input 
          required 
          onChange={(e) => setText(e.target.value)}
          className="w-full bg-transparent pl-4 py-3 text-sm md:text-base text-white focus:outline-none placeholder-gray-500"
          type="search" 
          value={text}
          placeholder="Search for free photos and videos..."
        />
        <button 
          type="submit" 
          className="bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-sm md:text-base font-medium px-8 py-3 rounded-xl transition cursor-pointer shadow-lg"
        >
          Search
        </button>
      </form>

      {/* Quick Filter Chips */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mt-6 max-w-4xl">
        <span className="text-xs text-gray-500 mr-1">Trending:</span>
        {['Nature', 'Wallpapers', 'Cyberpunk', 'Animals', 'Minimalist', 'Cars', 'Architecture', 'Space'].map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => handleFilterClick(filter)}
            className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-gray-300 text-xs px-4 py-2 rounded-full transition cursor-pointer"
          >
            {filter}
          </button>
        ))}
      </div>

    </div>
  );
};

export default SearchBar;