import { useEffect, useRef, useState } from 'react'
import { navbarStyles } from '../assets/dummyStyles';
import img1 from '../assets/logo.png';
import { ChevronDown, LogOut, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navbar = ({user : propUser, onLogout }) => {
    const navigate= useNavigate();
    const menuRef = useRef();
    const [menuOpen, setMenuOpen] = useState(false);

    const user = propUser || {
        name : "",
        email : "",
    };

    const togglemenu =()=> setMenuOpen((prev) => !prev);

    const handleLogout =()=>{
        setMenuOpen(false);
        localStorage.removeItem("token");
        onLogout?.();
        navigate("/login");
    };


    // close the toggle is click outside

    useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  return (
    <header className={navbarStyles.header}>
        <div className={navbarStyles.container}>

            <div
            onClick={()=>navigate("/")} 
            className={navbarStyles.logoContainer}>
                <div className={navbarStyles.logoImage}>
                    <img src={img1} alt="logo" />

                </div>

                <span className={navbarStyles.logoText}>Expanse <span className='text-emerald-700'>Tracker</span> </span>

            </div>

            {/* user present */}
            {user &&(
                <div className={navbarStyles.userContainer} ref={menuRef} >
                    <button onClick={togglemenu} className={navbarStyles.userButton} >
                        <div className='relative'>
                            <div className={navbarStyles.userAvatar}>
                                {user?.name?.[0]?.toUpperCase() || "U"}

                            </div>

                            <div className={navbarStyles.statusIndicator}>
                                

                            </div>
                        </div>
                        <div className={navbarStyles.userTextContainer}>
                            <p className={navbarStyles.userName}>
                                {user?.name || "User"}
                            </p>
                            <p className={navbarStyles.userEmail}>
                                {user?.email || "email@gmail.com"}
                            </p>
                            
                        </div>

                        <ChevronDown className= {navbarStyles.chevronIcon(menuOpen)} />
                    </button>

                    {menuOpen && (
                            <div className={navbarStyles.dropdownMenu}>
                                <div className={navbarStyles.dropdownHeader}>
                                <div className="flex items-center gap-3">
                                    <div className={navbarStyles.dropdownAvatar}>
                                    {user?.name?.[0]?.toUpperCase() || "U"}
                                    </div>

                                    <div>
                                    <div className={navbarStyles.dropdownName}>
                                        {user?.name || "User"}
                                    </div>
                                    <div className={navbarStyles.dropdownEmail}>
                                        {user?.email || "User@gmail.com"}
                                    </div>
                                    </div>
                                </div>
                                </div>

                                <div className={navbarStyles.menuItemContainer}>
                                <button
                                    onClick={() => {
                                    setMenuOpen(false);
                                    navigate("/profile");
                                    }}
                                    className={navbarStyles.menuItem}
                                >
                                    <User className="w-4 h-4" />
                                    <span>My Profile</span>
                                </button>
                                </div>

                                <div>
                                    <button onClick={handleLogout} className={navbarStyles.logoutButton}>
                                        <LogOut className="w-4 h-4"/>
                                        <span>Log Out</span>
                                          </button>
                                </div>


                            </div>
                            )}

                </div>
            )}




        </div>

    </header>
  )
}

export default Navbar