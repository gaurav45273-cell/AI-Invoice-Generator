import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import {navbarStyles} from '../assets/dummyStyles';
import logo from '../assets/logo.png';
import { Show, useAuth, useClerk } from '@clerk/react';


const Navbar = () => {

    const [open, setOpen] = useState(false);
    const {isSignedIn} = useAuth();
    const clerk = useClerk();

    const navigate = useNavigate();

    useEffect(() => {
        if (isSignedIn) navigate('/app/dashboard', { replace: true });
    }, [isSignedIn, navigate]);

    //to open sign in modal
    function openSignIn() {
        try {
            if(clerk && typeof clerk.openSignIn === 'function') {
                clerk.openSignIn();
            }
            else{
                navigate("/login");
            }
        } 
        catch (err) {
            console.error("openSignIn failed:", err);
            navigate("/login");
        }
    }

    // to open signup model
    function openSignUp() {
        try {
            if(clerk && typeof clerk.openSignUp === 'function') {
                clerk.openSignUp();
            }
            else{
                navigate("/signup");
            }
        } 
        catch (err) {
            console.error("openSignUp failed:", err);
            navigate("/signup");
        }
    }

  return (
    
    <header className={navbarStyles.header}>
        <div className={navbarStyles.container}>
            <nav className={navbarStyles.nav}>
                <div className={navbarStyles.logoSection}>
                    <Link to='/' className={navbarStyles.logoLink}>
                        <img src={logo} alt="Logo" className={navbarStyles.logoImage} />
                        <span className={navbarStyles.logoText}>InvoiceAI</span>
                    </Link>
                    <div className={navbarStyles.desktopNav}>
                        <a href="#features" className={navbarStyles.navLinkInactive}>
                            Features
                        </a>
                        <a href="#pricing" className={navbarStyles.navLink}>
                            Pricing
                        </a>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className={navbarStyles.authSection}>
                        <Show when="signed-out">
                            <button onClick={openSignIn} className={navbarStyles.signInButton} type='button'> 
                                Sign In
                            </button>
                            <button onClick={openSignUp} className={navbarStyles.signUpButton} type='button'>
                                <div className={navbarStyles.signUpOverlay}></div>
                                <span className={navbarStyles.signUpText}>Get Started</span>
                                <svg
                                    className={navbarStyles.signUpIcon}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <path d="M5 12h14m-7-7l7 7-7 7" />
                                </svg>
                            </button>
                        </Show>
                    </div>
                    { /* Mobile Toggle */ }
                    <button onClick={() => setOpen(!open)} className={navbarStyles.mobileMenuButton}>
                        <div className={navbarStyles.mobileMenuIcon}>
                            <span className={`${navbarStyles.mobileMenuLine1} ${
                                open ? navbarStyles.mobileMenuLine1Open : navbarStyles.mobileMenuLine1Closed
                            }`}>
                                
                            </span>

                            <span className={`${navbarStyles.mobileMenuLine2} ${
                                open ? navbarStyles.mobileMenuLine2Open : navbarStyles.mobileMenuLine2Closed
                            }`}>
                                
                            </span>

                            <span className={`${navbarStyles.mobileMenuLine3} ${
                                open ? navbarStyles.mobileMenuLine3Open : navbarStyles.mobileMenuLine3Closed
                            }`}>
                                
                            </span>
                        </div>
                    </button>
                </div>
            </nav>
        </div>
        <div className={`${open ? "block" : "hidden"} ${navbarStyles.mobileMenu}`}>
            <div className={navbarStyles.mobileMenuContainer}>
                <a href="#features" className={navbarStyles.mobileNavLink}>
                    Features
                </a>
                <a href="#pricing" className={navbarStyles.mobileNavLink}>
                    Pricing                 
                </a>

                <div className={navbarStyles.mobileAuthSection}>
                    <Show when="signed-out">
                        <button onClick={openSignIn} className={navbarStyles.mobileSignIn}>
                            Sign In 
                        </button>

                        <button onClick={openSignUp} className={navbarStyles.mobileSignUp}>
                            Get Started
                        </button>
                    </Show>
                </div>
            </div>
        </div>
    </header>
    
  )
}

export default Navbar;