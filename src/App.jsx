import Header from './components/Header'
import Footer from './components/Footer'
import Body from './components/Body'
import Login from './components/Login'
import { Routes, Route } from 'react-router-dom'
import BasePage from './components/BasePage'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<BasePage />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App