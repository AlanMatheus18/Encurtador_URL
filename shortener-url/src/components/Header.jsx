import React from 'react'
import Btn from './Btn'
import { FaLink } from "react-icons/fa";
const Header = () => {
    return (
        <>
            <nav className='flex justify-around items-center p-5'>
                <div className="flex items-center gap-2">
                    <FaLink className='text-amber-50 text-3xl'/>
                    <h1  className='font-montserrat text-xl font-bold text-amber-50'>EncurtadorURL</h1>
                </div>
                <div className="flex justify-center items-center gap-8 list-none text-amber-50">
                    <li><a href="" className=''>Como Funciona</a></li>
                    <li><a href="">Vantagens</a></li>
                    <li><a href="">Preços</a></li>
                </div>
                <div className="btns">
                        <Btn texto="Login"/>
                </div>
            </nav>
            <div className='border-t border-amber-50 h-px opacity-40'></div>
        </>
    )
}

export default Header