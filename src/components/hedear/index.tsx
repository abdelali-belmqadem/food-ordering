import { Routes } from "@/constants/enums";
import Link from "../link";
import Navbar from "./NavBar";
import CartBotton from "./cart-Botton";

function Header() {
  return (
    <header  className="m-10  lg:!m-0 lg:px-15  ">
      <div className="container mx-auto  flex items-center my-0  justify-between ">
        <Link href={Routes.ROOT} className="text-primary font-bold flex  text-2xl"><samp>🍕</samp><h1>Pizza</h1></Link>
      
       <Navbar/>
       <CartBotton /></div>
    </header>
  );
}

export default Header;
