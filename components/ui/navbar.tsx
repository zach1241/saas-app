import React from "react";
import Image from "next/image";
import Link from "next/link";
import NavbarItems from "./Navitems";

const NavBar = () => {
  return (
    <nav className="navbar">
        <Link href="/">
            <div className="flex items-center gap-2.5 cursor-pointer">
                <Image 
                src="/images/logo-100.png" 
                alt="Logo" 
                width={46} 
                height={44} />
            </div>
        </Link>
        <div className="flex items-center gap-8">
            <NavbarItems />
            <p>Sign In</p>
        </div>
    </nav>
  )
}
export default NavBar;