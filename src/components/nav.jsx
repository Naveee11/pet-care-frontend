import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import {
  FaHome,
  FaList,
  FaPaw,
  FaPlus,
  FaSignOutAlt,
  FaUser
} from 'react-icons/fa'

const Nav = () => {
  const { user, logOut } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = () => {
    logOut()
    navigate('/')
  }

  return (
    <nav className='navbar navbar-expand-lg navbar-dark bg-secondary shadow-sm'>
      <div className='container-fluid p-3 px-5'>
        {/* Brand/Logo */}
        <Link
          className='navbar-brand d-flex align-items-center'
          to='/dashboard'
        >
          <FaPaw className='me-2' />
          <span className='d-none d-sm-inline'>PetCare</span>
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className='navbar-toggler'
          type='button'
          data-bs-toggle='collapse'
          data-bs-target='#navbarContent'
          aria-controls='navbarContent'
          aria-expanded='false'
          aria-label='Toggle navigation'
        >
          <span className='navbar-toggler-icon'></span>
        </button>

        {/* Collapsible Content */}
        <div className='collapse navbar-collapse' id='navbarContent'>
          {/* Main Navigation Links */}
          <ul className='navbar-nav me-auto mb-2 mb-lg-0'>
            <li className='nav-item'>
              <Link
                className='nav-link d-flex align-items-center'
                to='/dashboard'
              >
                <FaHome className='me-1' />
                <span className='ms-1'>Dashboard</span>
              </Link>
            </li>
            <li className='nav-item'>
              <Link
                className='nav-link d-flex align-items-center'
                to='/directory'
              >
                <FaList className='me-1' />
                <span className='ms-1'>Directory</span>
              </Link>
            </li>
            <li className='nav-item'>
              <Link
                className='nav-link d-flex align-items-center'
                to='/add-pet'
              >
                <FaPlus className='me-1' />
                <span className='ms-1'>Add Pet</span>
              </Link>
            </li>
          </ul>

          {/* User Info and Logout */}
          <div className='d-flex flex-column flex-lg-row align-items-center'>
            <div className='text-white me-lg-3 mb-2 mb-lg-0 d-flex align-items-center'>
              <FaUser className='me-2' />
              <span className='d-none d-md-inline text-nowrap'>
                {user?.user?.name || 'User'}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className='btn btn-outline-light d-flex align-items-center'
            >
              <FaSignOutAlt className='me-1' />
              <span className='d-none d-sm-inline'>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Nav
