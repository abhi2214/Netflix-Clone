import React from 'react'

const Navbar = () => {
  return (
    <div className='navbar-container'>
        <div className="navbar-logo">
        <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" alt="Netflix Logo" width="150" />
        </div>
        <div className="navbar-background">
            <img src="/assets/netflix-hero.jpg" alt="Netflix-style hero" />
        </div>
      <button>Sign in</button>
    </div>
  )
}

export default Navbar
