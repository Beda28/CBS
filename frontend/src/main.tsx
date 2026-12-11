import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import { Index } from './pages'
import { DepDashbord } from './pages/dep'
import { PosDashbord } from './pages/pos'
import { EmpDashbord } from './pages/emp'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<Index />} />

      <Route path='/emp' element={<EmpDashbord />} />
      <Route path='/dep' element={<DepDashbord />} />
      <Route path='/pos' element={<PosDashbord />} />
    </Routes>
  </BrowserRouter>
)
