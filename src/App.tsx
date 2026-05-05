import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import About from './pages/AboutPage'
import MaterialsPage from './pages/MaterialPage';
import ServicePage from './pages/servicesPage';
import ContactPage from './pages/ContactPage';


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path='/about' element={<About/>}/>
      <Route path='/materials' element ={<MaterialsPage/>}/>
      <Route path='/services' element ={<ServicePage/>}/>
      <Route path ='/contact' element ={<ContactPage/>}/>
    </Routes>
  )
}
