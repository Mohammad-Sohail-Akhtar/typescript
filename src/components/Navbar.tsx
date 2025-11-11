import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
      <div className='navi'>
      <ul className='navigatiion'>
        <li>
        <Link style={{textDecoration:"none"}} to={'/'}>Crud</Link>
        </li>
        <li>
        <Link style={{textDecoration:"none"}} to={'/second'}>Second</Link>
        </li>
        <li>
        <Link style={{textDecoration:"none"}} to={'/recipe'}>Recipe</Link>
        </li>
      </ul>
    </div>
    </>
  )
}

export default Navbar
