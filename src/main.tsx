import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import './index.css'
// import App from './App.tsx'
// import Fetch from './components/Fetch.tsx'
import Receip from './components/Receip.tsx'
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <App/>
    </BrowserRouter>
    {/* <App /> */}
    {/* <Fetch/> */}
    {/* <Receip/> */}
  </StrictMode>,
)
