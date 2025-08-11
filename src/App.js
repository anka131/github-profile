
import { useState } from 'react';
import Hero from './components/Hero'
import Profile from './components/Profile';
import Search from './components/Search';
import Repos from './components/Repos';

function App() {
  const [repos, setRepos] = useState([]);
  const [user, setUser] = useState('');
   const [searchTerm, setSearchTerm] = useState("");

  return (
      <div className='bg-[#20293A] font-body'>
        <Hero />
        <Search setRepos={setRepos} setUser={setUser} setSearchTerm={setSearchTerm} searchTerm={searchTerm}/>
        <Profile setUser={setUser} user={user} /> 
        <Repos  repos={repos} setRepos={setRepos} />
      </div>
  )
}

export default App;
