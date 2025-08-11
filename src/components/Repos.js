import { useEffect, useState} from "react";

function Repos({ setRepos, repos}) {
    const [showAll, setShowAll] = useState(false);
  useEffect(() => {
  fetch("https://api.github.com/users/github/repos")
    .then(res => res.json())
    .then(data => setRepos(data));
}, []);

const displayedRepos = showAll ? repos : repos.slice(0, 4);

  return (
  <div className="2xl:w-[75%] xl:w-[90%] lg:w-[100%] m-auto flex flex-col justify-center">
     <div className="flex flex-wrap justify-center ">
       {displayedRepos.map((repo) => {
        const updatedDate = new Date(repo.updated_at);
        const today = new Date();
        const diffTime = Math.abs(today - updatedDate);
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

        return (
          <div key={repo.id} className="xl:w-[40%] lg:w-[40%] sm:w-[100%] flex flex-col p-4 m-4 bg-custom-gradient rounded-lg" >
            <h3 className="text-[#CDD5E0] mb-3 text-lg">{repo.name}</h3>
            <p className="text-[#97A3B6]">{repo.description || "No description"}</p>
            
            <div className="flex mt-5">
              {repo.license ?
              <>
                <img src="/img/Chield_alt.svg" alt="Licence" className="mr-1" />
                <p className="text-[#97A3B6] pr-2">{repo.license.spdx_id}</p>
                </> : null
                }
            
            <img src="/img/Nesting.svg" alt="Forks" className="mr-1" />
            <p className="text-[#97A3B6] pr-2"> {repo.forks}</p>
            <img src="/img/Star.svg" alt="Stars" className="mr-1" />
            <p className="text-[#97A3B6] pr-2"> {repo.stargazers_count}</p>
            <p className="text-[#97A3B6] text-xs ml-3">updated {diffDays > 0 ? `${diffDays} days ago` : "Today"}</p>
            </div>
          </div>
        );
       })}
      
    </div>
     {repos.length > 4 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="text-[#CDD5E0] p-16"
        >
          {showAll ? "Show Less" : "View All Repositories"}
        </button>
      )}
  </div>
   
  );
}

export default Repos;
