import { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { nav } from './data'
import * as S from './pages/Site'
import Admissions from './pages/Admissions'
import Portal from './pages/Portals'
import './styles.css'
function App() {
  const [open, setOpen] = useState(false), [sub, setSub] = useState(false), { pathname } = useLocation()
  useEffect(() => { setOpen(false); scrollTo(0,0) }, [pathname])
  return <>
    <header className="top"><Link to="/" className="brand"><b>SK</b>Shalom Kiddies College</Link>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav className={open?'open':''}>{nav.map(([to,l]) => <NavLink key={to} to={to} end={to==='/'}>{l}</NavLink>)}<Link className="btn" to="/admissions">Apply Now</Link></nav></header>
    <main key={pathname}><Routes>
      <Route path="/" element={<S.Home/>}/><Route path="/about" element={<S.About/>}/><Route path="/academics" element={<S.Academics/>}/>
      <Route path="/admissions" element={<Admissions/>}/><Route path="/school-life" element={<S.Life/>}/><Route path="/news" element={<S.News/>}/>
      <Route path="/news/:id" element={<S.Article/>}/><Route path="/gallery" element={<S.Gallery/>}/><Route path="/contact" element={<S.Contact/>}/><Route path="/team" element={<S.Team/>}/>
      {['parent','student','admin'].map(k => <Route key={k} path={k==='admin'?'/admin':`/${k}-portal`} element={<Portal key={k} kind={k}/>}/>)}
      <Route path="*" element={<S.NotFound/>}/></Routes></main>
    <footer><div className="wrap grid">
      <div><h3>Shalom Kiddies College</h3><p><a href="tel:+2348033695999">+234 803 369 5999</a><br/><a href="mailto:shalomoyeniran9@gmail.com">shalomoyeniran9@gmail.com</a></p><p>Facebook, Instagram, YouTube: coming soon</p></div>
      <div className="links">{[...nav.slice(1),['/parent-portal','Parent Portal'],['/student-portal','Student Portal'],['/admin','Admin Demo'],['/team','Creative Team']].map(([to,l]) => <Link key={to} to={to}>{l}</Link>)}</div>
      <form onSubmit={e => { e.preventDefault(); setSub(true); e.target.reset() }}><label>Newsletter email<input type="email" required/></label><button className="btn">Subscribe</button>{sub && <p role="status">Demo only: no subscription was saved.</p>}</form>
    </div><p className="wrap">© {new Date().getFullYear()} Shalom Kiddies College. Demonstration website by FRAMMA.</p></footer>
  </>
}
createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>)
