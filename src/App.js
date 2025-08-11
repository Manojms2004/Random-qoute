import './App.css';
import RandomFile from './Components/RandomFile';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Welcome from './Components/Welcome';
function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<Welcome/>}/>
          <Route path='/ran' element={<RandomFile/>}/>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
