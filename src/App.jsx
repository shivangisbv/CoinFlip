import{BrowserRouter as Router, Route, Routes, NavLink } from 'react-router-dom';
import './App.css'
import CoinFlip from './components/CoinFlip';

function App() {
  return (
    <>
      <Router >
          <nav className='nav'>
            <NavLink to="/" className={({ isActive }) => (isActive ? "active-link" : "")}>CoinFlip</NavLink>
          </nav>
          <Routes>
            <Route path='/' element={<CoinFlip />} />


          </Routes>
      </Router>
    </>
  )
}

export default App
