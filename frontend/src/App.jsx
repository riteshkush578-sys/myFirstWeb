import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/pages/Home";
import Academic from "./components/pages/Academic";
import ViewCourses from "./components/pages/viewCourses";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/academic" element={<Academic />}/>
        <Route path="/viewCourses" element={<ViewCourses />}/>
      </Routes>
    </Router>
  );
}

export default App;


