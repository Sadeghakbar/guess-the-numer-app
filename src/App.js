import './App.css';
import Home from './components/home/home';
import Sample from './components/sample/sample';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sample" element={<Sample />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
