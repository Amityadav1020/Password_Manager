import React from 'react'

const Navbar = () => {
    return (
        <nav className='sticky top-0 w-full flex justify-around px-6 bg-slate-800 text-white h-14 items-center'>
            <div className="logo font-bold text-2xl">
                <span className='text-green-500'>&lt;</span>
                Pass
                <span className='text-green-500'>OP/&gt;</span>

            </div>

            {/* <ul className='flex gap-2'>

                <li className='hover:font-bold'><a href="/">Home</a></li>
                <li className='hover:font-bold'><a href="">About</a></li>
                <li className='hover:font-bold'><a href="">Contact</a></li>

            </ul> */}

            <button className='flex gap-1 items-center border-2 rounded-full px-2'>
            <img className='invert' src="/icons/github.svg" alt="" />
            <span>Github</span>
            </button>

        </nav>
    )
}

export default Navbar
