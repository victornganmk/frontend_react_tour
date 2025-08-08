import { useState } from 'react';
import logo from '/src/image/nav-logo.png';
import PageLink from './PageLink';
import SocialLink from './SocialLink';

const Navbar = () => {
    const [isToggle, setToggle] = useState(false);
    const handleToggle = () => {
        setToggle(!isToggle);
    };

    return (
        <nav className="navbar">
            <div className="container navbar-flex">
                <img src={logo} alt="" className="logo"/>

                <div className="main-menu">
                    <PageLink groupName="menu-list" itemName="menu-item"/>
                </div>
                <div className="icon-menu">
                    <SocialLink />
                </div>

                <div className="mobile-menu">
                    <div className="mobile-menu-toggle" onClick={handleToggle}>
                        <i className="fa-solid fa-bars fa-2x"></i>
                    </div>
                    <div className={isToggle ? "mobile-menu-items active" : "mobile-menu-items"}>
                        <PageLink groupName="mobile-menu-list" itemName=""/>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
