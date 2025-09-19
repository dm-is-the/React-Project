import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Courses from "./components/Courses";
import Contact from "./components/Contact";
import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;


// import React from 'react';
// import CharacterCard from './Marvels/CharacterCard';
// import ironmanImg from './assets/ironman.jpg';
// import spidermanImg from './assets/spiderman.jpg';
// import marvelVideo from './assets/marvel-intro.mp4';
// import './App.css';

// function App() {
//   const characters = [
//     { name: 'Iron Man', alias: 'Tony Stark', image: ironmanImg },
//     { name: 'Spider-Man', alias: 'Peter Parker', image: spidermanImg },
//   ];

//   return (
//     <div className="App">
//       <h1>Marvel Universe</h1>

//       <video width="100%" height="auto" autoPlay loop muted>
//         <source src={marvelVideo} type="video/mp4" />
//         Your browser does not support the video tag.
//       </video>

//       <div className="card-container">
//         {characters.map((char, index) => (
//           <CharacterCard
//             key={index}
//             name={char.name}
//             alias={char.alias}
//             image={char.image}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;

