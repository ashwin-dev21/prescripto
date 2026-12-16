import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import Header from '../components/Header'
import SpecialityMenu from '../components/SpecialityMenu'

const Home = () => {
  const { token } = useContext(AppContext)

  if (!token) {
    return <Navigate to='/login' replace />
  }

  return (
    <div>
      <Header />
      <SpecialityMenu />
    </div>
  )
}

export default Home