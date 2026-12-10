import { Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Header from './Components/Header'
import Home from './Pages/Home'
import Saved from './Pages/Saved'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/saved' element={<Saved />} />
        <Route path='/*' element={<Home />} />
      </Routes>
      <ToastContainer position="top-center" theme="colored" autoClose={2500} />
    </>
  )
}
export default App
