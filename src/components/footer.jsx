import React from 'react'

const Footer = () => {
  return (
    <div>
      <footer className='bg-light py-3 mt-auto'>
        <div className='text-center text-muted'>
          <small>
            © {new Date().getFullYear()} PetCare - All rights reserved
          </small>
        </div>
      </footer>
    </div>
  )
}

export default Footer
