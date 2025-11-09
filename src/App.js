
import React from 'react';
import {Routes,Route,Link} from "react-router-dom"
import Home from './Home';
import Contact from './Contact';
import About from './About';

function App() {

  return (
    <div>
      <h2>Student Portal</h2>
      <nav>
        <Link to='/'>Home</Link>|{""}
        <Link to='/about'>About</Link>|{""}
        <Link to='/contact'>Contact</Link>|{""}
      </nav>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Contact" element={<Contact/>}/>
        <Route path="/About" element={<About/>}/>

      </Routes>
    </div>
    
  );
}
export default App;