import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Signup from './components/Signup'
import Navbar from './components/Navbar'
import Employee from './components/Employee'
import { Route, Routes } from 'react-router-dom'
import Employeef from './components/Employeef'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    {/* <Employee/>  */}
      {/* <Signup/> */}
<Routes>


<Route path='/h' element={<Employee/>}/>
<Route path='/e' element={<Employeef/>}/>

</Routes>
    </>
  )
}

export default App




