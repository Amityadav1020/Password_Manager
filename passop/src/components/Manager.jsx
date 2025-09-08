import React, { useEffect, useState } from 'react'
import { useRef } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setform] = useState({ site: '', username: '', password: '' })
    const [passwordArray, setPasswordArray] = useState([])

    useEffect(() => {
        let passwords = localStorage.getItem("passwords");
        if (passwords) {
            setPasswordArray(JSON.parse(passwords))
        }
    }, [])

    const copyText = (text) => {
        toast('Copied to clipboard', {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",

        });
        navigator.clipboard.writeText(text)
    }


    const showPassword = () => {
        passwordRef.current.type = 'password'
        if (ref.current.src.includes('/icons/crosseye.png')) {
            ref.current.src = '/icons/eye.png'
        } else {

            passwordRef.current.type = 'text'
            ref.current.src = '/icons/crosseye.png'
        }
    }

    const savePassword = () => {

        if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {


            setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])
            localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
            console.log([...passwordArray, form])
            setform({ site: '', username: '', password: '' })
            toast('Password saved successfully', {
                position: "top-right",
                autoClose: 1000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",

            });
        } else {
            toast('Password not saved ', {
                position: "top-right",
                autoClose: 1000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",

            });
        }
    }

    const deletePassword = (id) => {
        console.log("Deleting the password with the id:", id)
        let c = confirm("Do you really want to delete?")
        if (c) {
            setPasswordArray(passwordArray.filter(item => item.id !== id))
            localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
        }
        toast('Password deleted successfully.', {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",

        });
    }
    const editPassword = (id) => {
        console.log("Editing the password with the id:", id)
        setform(passwordArray.filter(i => i.id === id)[0])
        setPasswordArray(passwordArray.filter(item => item.id !== id))
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    return (

        <>

            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"

            />

            {/* below code is for background from this link "https://bg.ibelick.com/" */}
            <div className="absolute inset-0 -z-10 h-full w-full bg-green-50 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
                <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-fuchsia-400 opacity-20 blur-[100px]"></div></div>

            <div className="p-2 md:p-0 mx-auto max-w-4xl">

                <h1 className='text-4xl font-bold text-center'><span className='text-green-500'>&lt;</span>
                    Pass
                    <span className='text-green-500'>OP/&gt;</span>
                </h1>
                <p className='text-green-900 text-center text-lg'>Your own Password Manager </p>

                <div className="text-black flex flex-col p-4 gap-4 md:gap-8 items-center">
                    <input value={form.site} onChange={handleChange} className='rounded-full border border-green-500 w-full px-4 py-1' placeholder='Enter Website URL' type="text" name='site' id='site' />

                    <div className="flex flex-col md:flex-row gap-4 md:gap-8 w-full">
                        <input value={form.username} onChange={handleChange} className='rounded-full border border-green-500 w-full px-4 py-1' placeholder='Enter Username' type="text" name='username' id='username' />

                        <div className="relative">

                            <input ref={passwordRef} value={form.password} onChange={handleChange} className='rounded-full border border-green-500 w-full px-4 py-1 relative' placeholder='Enter Password' type="password" name='password' id='password' />
                            <span className='absolute  right-0 top-[2px] cursor-pointer' onClick={showPassword}><img ref={ref} className='p-[4px] ' width={28} src="/icons/eye.png" alt="" /></span>
                        </div>


                    </div>

                    <button onClick={savePassword} className='flex items-center w-fit bg-green-400 rounded-full px-2 py-1 pr-3 border border-green-700 hover:bg-green-300  gap-1'>
                        <lord-icon
                            src="https://cdn.lordicon.com/vjgknpfx.json"
                            trigger="hover"
                            colors="primary:#121331,secondary:#242424"
                        >
                        </lord-icon>Save</button>

                </div>

                <div className="passwords">
                    <h2>Your Passwords</h2>
                    {passwordArray.length === 0 && <div>No Passwords to show</div>}

                    {passwordArray.length !== 0 &&
                        <table className="table-auto w-full rounded-md overflow-hidden">
                            <thead className='bg-green-700 text-white'>
                                <tr >
                                    <th className='py-2'>Site</th>
                                    <th className='py-2'>Username</th>
                                    <th className='py-2'>Password</th>
                                    <th className='py-2'>Actions</th>
                                </tr>
                            </thead>
                            <tbody className='bg-green-200'>
                                {passwordArray.map((item, index) => {
                                    return <tr key={index}>
                                        <td className='py-2 border border-white text-center '>
                                            <div className='flex items-center justify-center'>


                                                <a href={item.site.startsWith('http') ? item.site : `https://${item.site}`} target='_blank' rel="noopener noreferrer">
                                                    <div className='flex justify-center items-center' >
                                                        <span>{item.site}</span>


                                                    </div>
                                                </a>
                                                <div className='lordicons size-7 cursor-pointer' onClick={() => copyText(item.site)}>

                                                    <lord-icon
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover" >
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className='py-2 border border-white text-center '>
                                            <div className='flex justify-center items-center' >
                                                <span>{item.username}</span>
                                                <div className='lordicons size-7 cursor-pointer' onClick={() => copyText(item.username)}>

                                                    <lord-icon
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover" >
                                                    </lord-icon>
                                                </div>

                                            </div></td>
                                        <td className='py-2 border border-white text-center '><div className='flex justify-center items-center' >
                                            <span>{item.password}</span>
                                            <div className='lordicons size-7 cursor-pointer' onClick={() => copyText(item.password)}>

                                                <lord-icon
                                                    style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                    src="https://cdn.lordicon.com/iykgtsbt.json"
                                                    trigger="hover" >
                                                </lord-icon>
                                            </div>

                                        </div></td>
                                        <td className='py-2 border border-white text-center '>
                                            <span className='cursor-pointer mx-1 ' onClick={() => { editPassword(item.id) }}>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/gwlusjdu.json"
                                                    trigger="hover"
                                                    style={{ "width": "25px", "height": "25px" }}>
                                                </lord-icon>
                                            </span>

                                            <span className='cursor-pointer mx-1 ' onClick={() => { deletePassword(item.id) }}>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/skkahier.json"
                                                    trigger="hover"
                                                    style={{ "width": "25px", "height": "25px" }}>
                                                </lord-icon>
                                            </span>
                                        </td>
                                    </tr>
                                })}

                            </tbody>
                        </table>}
                </div>

            </div>

        </>
    )
}

export default Manager

