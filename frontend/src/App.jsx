
import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import { me } from './features/auth'

const App = () => {

  useEffect(() => {

    const fetchUser = async () => {
      try {
        const data = await me()
        console.log(data)
      } catch (error) {
        if (error.response?.status !== 401) {
          console.error('Could not fetch the current user:', error)
        }
      }
    }

    fetchUser()

  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
