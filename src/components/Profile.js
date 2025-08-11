import { useEffect } from "react";


function Profile({setUser, user}) {
      useEffect(() => {
      fetch("https://api.github.com/users/github")
        .then(res => res.json())
        .then(data => setUser(data));
    }, []);
  return (
    <div className='2xl:w-[62%] xl:w-[90%] m-auto lg:w-[90%]  sm:w-[90%] lg:flex-nowrap sm:flex-wrap 2xl:justify-start sm:justify-start flex lg:justify-center'>
        <div className="mt-[-50px] lg:mb-5"> 
           <img className='w-[150px] rounded-3xl border-solid border-[10px] border-[#20293A]' src={user.avatar_url} alt='avatar' />
            <h3 className="text-[#CDD5E0] text-3xl font-medium mt-4">{user.name}</h3>
            <p className="text-[#CDD5E0] text-md mt-2">{user.bio}</p>
        </div>
            
  
        <div className='flex flex-row items-start gap-x-8 lg:gap-x-2 mt-5 lg:text-sm  sm:flex-wrap'>
            
            <div className="bg-[#111729] text-[#CDD5E0] flex justify-between rounded-2xl p-3">
            <p className=" p-2 px-5 border-r border-[#364153]">Followers</p>
            <p className=" p-2 px-5 " >{user.followers}</p>
        </div>
        <div className="flex shrink bg-[#111729] text-[#CDD5E0] rounded-2xl p-3" >
            <p className=" p-2 px-5 border-r border-[#364153]">Following</p>
            <p className=" p-2 px-5 shrink">{user.following}</p>
        </div>
        <div className="bg-[#111729] text-[#CDD5E0] flex justify-between rounded-2xl 2xl:mt-0 lg:mt-0 p-3 sm:mt-5 ">
            <p className=" p-2 px-5 border-r border-[#364153]">Location</p>
            <p className=" p-2 px-5 shrink">{user.location}</p>
        </div>
        </div>
 
        </div>
    
  )
}

export default Profile