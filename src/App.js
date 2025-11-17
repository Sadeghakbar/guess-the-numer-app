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
        <Route path="/game/easy" element={<Sample level={10} />} />
          <Route path="/game/medium" element={<Sample level={100} />} />
          <Route path="/game/hard" element={<Sample level={1000} />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
