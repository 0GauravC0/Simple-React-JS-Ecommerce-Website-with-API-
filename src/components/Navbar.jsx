import {Link} from "react-router-dom";
import {useContext, useState} from "react";
import {AuthContext} from "../context/AuthContext.jsx";



export default function Navbar (){
    const {user} = useContext(AuthContext);
    const {logOut} = useContext(AuthContext);
    return(
        <nav className='navbar'>
          <div className='navbar-container'>
              <Link to={'/'} className={'navbar-brand'}>ShopHub22</Link>
              <div className={'navbar-links'}>
                  <Link to={'/about'} className={'navbar-link'}>About</Link>
                  <Link to={'/checkout'} className={'navbar-link'}>Cart</Link>
              </div>
              {user ? <><div className={'welcome-text'}>
                      <p >Welcome back {user.email.slice(0,8).toUpperCase()}</p>
                      <button onClick={()=> logOut()} className={'btn btn-secondary'}>Log out</button>
                  </div>
              </>: <div className={'navbar-links'}>
              <Link to={'/auth'} className={'btn btn-primary'}>Register</Link>
                   </div>
              }
          </div>
        </nav>
    )
}