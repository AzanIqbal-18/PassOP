import React, { useEffect } from 'react'
import { CirclePlusIcon } from "@animateicons/react/lucide";
import { ToastContainer, toast } from 'react-toastify';
import { CopyIcon } from "@animateicons/react/lucide";
import { useRef, useState } from 'react';
import { Edit02Icon } from "@animateicons/react/huge";
import { Trash2Icon } from "@animateicons/react/lucide";
import { v4 as uuidv4 } from 'uuid';




const Manager = () => {
    const ref = useRef()
    const passref = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setpasswordArray] = useState([])
    useEffect(() => {
        let passwords = localStorage.getItem("passwords")
        if (passwords) {
            setpasswordArray(JSON.parse(passwords))
        }
    }, [])
    const copytext = (text) => {
        toast('Copy To Clipboard 👍🏻!', {
            position: "top-right",
            autoClose: 2500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark"
        });
        navigator.clipboard.writeText(text)
    }

    const showpassword = () => {
        //   alert("You want to show your password?")
        passref.current.type = "text"
        if (ref.current.src.includes("icons/off-eye.svg")) {

            ref.current.src = "icons/eye.svg"
            passref.current.type = "password"
        }
        else {
            ref.current.src = "icons/off-eye.svg"
            passref.current.type = "text"
        }

    }
    const savePassword = () => {
        if (form.site.length >= 3 && form.username.length >= 3 && form.password.length >= 3) {
             const updatedPasswords = [...passwordArray, { ...form, id: uuidv4() }];
            setpasswordArray(updatedPasswords);
            localStorage.setItem("passwords", JSON.stringify(updatedPasswords));
            setform({ site: "", username: "", password: "" });

            toast('Password save ☺️', {
                position: "top-right",
                autoClose: 2500,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark"
            });
        } else {
           toast('Atleast 3 character to save 🫢')
        }
    };

    const deletePassword = (id) => {
        console.log("the Delete passwors id is:", id)
        let c = confirm("Do you really want to do")
        if (c) {
            setpasswordArray(passwordArray.filter(item => item.id !== id))
            localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
            toast('Password deleted 🙁', {
                position: "top-right",
                autoClose: 2500,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark"
            });
        }

    }
    const editPassword = (id) => {
        console.log("the edit passwors id is:", id)
        setform(passwordArray.filter(i => i.id === id)[0])
        setpasswordArray(passwordArray.filter(item => item.id !== id))
        // localStorage.setItem("passwords", JSON.stringify([...passwordArray, form]))
        // console.log([...passwordArray, form])
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }


    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={2500}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
            />

            <div className="absolute inset-0 -z-10 h-full w-full bg-green-50 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size[14px_24px]"><div className="absolute left-0 right-0 top-0 -z-10 m-auto h-77.5 w-77.5 rounded-full bg-fuchsia-400 opacity-20 blur-[100px]"></div></div>
            <div className="p-2 md:p-0 lg:w-[75%] lg:mx-auto md:mycontainer">
                <h1 className='text-4xl font-bold text-center'><span className='text-green-500'>&lt;</span>
                    <span>Pass</span>
                    <span className='text-green-500'>OP/&gt;</span></h1>
                <p className='text-green-900 text-lg text-center'>Your Own Password Manager</p>

                <div className="flex flex-col p-2 gap-4 items-center">
                    <input value={form.site} onChange={handleChange} className='border border-green-500 w-full rounded-xl px-4 py-1' type="text" placeholder='Enter Website Name/URL' name="site" id="site" />
                    <div className="flex flex-col md:flex-row w-full gap-4">
                        <input value={form.username} onChange={handleChange} className='border border-green-500 w-full rounded-xl px-4 py-1' type="text" placeholder='Enter Your Username' name="username" id="username" />
                        <div className="relative">
                            <input value={form.password} onChange={handleChange} className='border border-green-500 w-full rounded-xl px-4 py-1' ref={passref} type="password" placeholder='Enter Password' name="password" id="password" />
                            <span className="absolute right-0 top-2 px-2 cursor-pointer" onClick={showpassword}><img ref={ref} src="icons/eye.svg" width={20} alt="" /> </span>
                        </div>

                    </div>
                    <button onClick={savePassword} className='inline-flex items-center hover:bg-green-600 gap-2 bg-green-500 rounded-3xl px-4 py-1 border border-green-900'><span><CirclePlusIcon className="inline-flex items-center pt-1"
                        size={30}
                        duration={1}
                        color="#ffffff"
                    /></span>Save Password </button>
                </div>
                <div className="passwords">
                    <h2 className='text-xl font-bold pb-2'>Your Passwords</h2>
                    {passwordArray.length === 0 && <div>No Passwords To Show</div>}
                    {passwordArray.length != 0 && <table className="table-auto w-full">
                        <thead className='bg-green-800 text-white'>
                            <tr>
                                <th className='py-2 rounded-tl-md'>Site</th>
                                <th className='py-2'>Username</th>
                                <th className='py-2 '>Password</th>
                                <th className='py-2 rounded-tr-md'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='bg-green-100'>
                            {passwordArray.map((item, index) => {
                                return <tr key={index}>
                                    <td className='lg:p-1.5 break-all border border-white text-center justify-center w-[38%]'><a href={item.site} target='-blank'>{item.site}</a>
                                        <span className="copy px-2" onClick={() => { copytext(item.site) }} >    <CopyIcon
                                            className='cursor-pointer flex justify-end'
                                            size={15}
                                            duration={1}
                                            color="black"

                                        /></span>

                                    </td>
                                    <td className='lg:py-1.5 break-all border border-white text-center w-30'>{item.username}
                                        <span className="copy px-2" onClick={() => { copytext(item.username) }} >    <CopyIcon
                                            className='cursor-pointer flex justify-end'
                                            size={15}
                                            duration={1}
                                            color="black"

                                        /></span></td>
                                    <td className='lg:py-1.5 break-all border border-white text-center w-30'>{item.password}
                                        <span className="copy px-2" onClick={() => { copytext(item.password) }} >    <CopyIcon
                                            className='cursor-pointer flex justify-end'
                                            size={15}
                                            duration={1}
                                            color="black"

                                        /></span></td>
                                    <td className='py-1.5 border border-white text-center w-32'>
                                        <span className='cursor-pointer mx-2' onClick={() => { editPassword(item.id) }}><Edit02Icon
                                            size={16}
                                            duration={1}
                                            color="black"
                                        /></span>
                                        <span className='cursor-pointer mx-2' onClick={() => { deletePassword(item.id) }}>
                                            <Trash2Icon
                                                size={16}
                                                duration={1}
                                                color="black"
                                            /></span>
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
