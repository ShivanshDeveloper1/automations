
import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import { me } from './features/auth'

const App = () => {
  const dispatch = useDispatch()

  useEffect(() => {

    const fetchUser = async () => {
      try {
        const data = await me()
        

        dispatch(setuserData(data))
      } catch (error) {
        if (error.response?.status !== 401) {
          console.error('Could not fetch the current user:', error)
        }
      }
    }

    fetchUser()

  }, [])

  const {userData} = useSelector((state)=>state.user)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={ userData? <Navigate to={"/"} /> : <Login /> } />
        <Route path="/" element={ userData? <Home /> : to={"/login"} } />
      </Routes>
    </BrowserRouter>
  )
}

export default App
