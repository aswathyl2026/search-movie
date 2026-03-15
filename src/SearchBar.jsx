import React, { useState } from 'react'

function SearchBar({setTitle}) {
      const [input, setInput] = useState("");

  const handleSubmit = (e) => {
                e.preventDefault();
               setTitle(input);
      }            ;
 return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Search Movie..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button type="submit">Search</button>

    </form>
  );
}

export default SearchBar
