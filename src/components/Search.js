import { useEffect, useState } from "react";

function Search({ setUser, searchTerm, setSearchTerm, setRepos }) {
  const [suggestions, setSuggestions] = useState([]);

    useEffect(() => {
    if (searchTerm.length < 3) {
      setSuggestions([]);
      return;
    }

    fetch(`https://api.github.com/search/users?q=${searchTerm}`)
      .then((res) => res.json())
      .then((data) => setSuggestions(data.items || []))
      .catch((err) => console.error(err));
  }, [searchTerm]);

  function handleSearch(username) {
    setSearchTerm(username);
    setSearchTerm("");
    setSuggestions([]);

    Promise.all([
      fetch(`https://api.github.com/users/${username}`).then((res) => res.json()),
      fetch(`https://api.github.com/users/${username}/repos`).then((res) => res.json())
    ])
      .then(([profileData, reposData]) => {
        setUser(profileData);
        console.log(profileData);
        
        setRepos(reposData);
        console.log(reposData);
        
      })
      .catch((err) => console.error(err));
  }

  return (
    <div className="absolute 2xl:left-[39%] xl:left-[30%] lg:left-[25%] sm:left-[10%] 2xl:top-[6%] xl:top-[6%] lg:top-[3%] sm:top-[5%] 2xl:w-[25%] xl:w-[40%] lg:w-[50%] sm:w-[80%]">
      <button 
      onClick={handleSearch}
      
      >

        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 20 20"
          className="text-white absolute top-[30%] left-3 z-40"
        >
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="M9 3.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      <input
        type="search"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        className="py-4 px-12 w-full outline-none rounded-lg bg-[#364153] text-[#CDD5E0] font-medium"
        placeholder="Search..."
      />
       {suggestions.length > 0 && (
        <ul className="absolute bg-[#20293A] w-full max-h-60 overflow-y-auto z-10">
          {suggestions.map((user) => (
            <li
              key={user.id}
              onClick={() => handleSearch(user.login)}
              className="p-3 hover:bg-gray-600 cursor-pointer text-[#CDD5E0]"
            >
              <img
                src={user.avatar_url}
                alt={user.login}
                className="inline-block w-[15%] rounded-lg mr-3"
              />
              {user.login}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


export default Search;
