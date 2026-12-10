import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Header() {
  const savedUsers = useSelector(state => state.saved.savedUsers)

  return (
    <nav className='navbar navbar-dark bg-dark px-4'>
      <Link to={'/'} className='navbar-brand'>Random User Generator</Link>
      <div>
        <Link to={'/'} className='text-light text-decoration-none mx-3'>Home</Link>
        <Link to={'/saved'} className='text-light text-decoration-none mx-3'>
          Saved Profiles <span className='badge bg-warning text-dark'>{savedUsers.length}</span>
        </Link>
      </div>
    </nav>
  )
}

export default Header
