
import { createRoot } from 'react-dom/client'
import './index.css'
import { Header } from './viewes/Header/Header'
import { Main } from './viewes/Main/Main'
import { Sidebar } from './viewes/Sidebar/Sidebar'
import { Footer } from './viewes/Footer/Footer'


createRoot(document.getElementById('root')).render(
  <div className='container'>
    <Header />
    <Main />
    <Sidebar />
    <Footer/>
  </div>,
)
