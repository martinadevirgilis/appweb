import React from "react";
import Footer from './Footer';
import Header from './Header';

//COMPONENTE LAYOUT, definisce la struttura comune di tutte le pagine (header + contenuto variabile + footer)
function Layout (props) {
    const {
        children, 
        navItems,
        logo,
        footerCourseLink
    } = props;

return (
<>
    <Header 
        logo={logo}
        navItems= {navItems}
    />

    {children} 

    <Footer
        courseLink={footerCourseLink}
        navItems={navItems}
    />
</>

    )
}

export default Layout;
