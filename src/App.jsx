import { Route, Routes } from 'react-router-dom'
import './App.css'
import LoginPage from './components/LoginPage'
import Register from './Register'
import Dash from './Dash'

function App() {


  return (
  
    <>
    
   
    <Register />
   <Routes>
      <Route path="/dash" element={<Dash />} />      
      <Route path="/login" element={ <LoginPage/>} />
    </Routes>
    </>
  )
}

export default App
