// import { Sun } from 'lucide-react'
// import { Button } from './ui/button'
// import { useNavigate } from 'react-router'
// import { useState } from 'react';
// import useAuth from '@/auth/store';
// import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle, AlertDialogTrigger } from '@radix-ui/react-alert-dialog';
// import { AlertDialogFooter, AlertDialogHeader } from './ui/alert-dialog';

// export default function Navbar() {
//     const navigate = useNavigate()
//     const [active, setActive] = useState("")
//     const isAuth = useAuth((state) => state.authStatus);
//     //console.log(isAuth)

//     const logout = useAuth((state) => state.logout);
//     const user = useAuth((state) => state.user);


//     return (
//         <>
//             <nav className="w-full dark:bg-black text-white border-b border-white/10 sticky top-0 z-50 w-full bg-black/80 backdrop-blur border-b border-white/10">
//                 <div className="mx-auto max-w-7xl px-6">
//                     <div className="flex h-14 items-center justify-between">

//                         {/* Left: App name */}
//                         <div className="flex items-center gap-3 ">
//                             <div className="h-6 w-6 rounded-md bg-neutral-300 text-center text-black" >A</div>
//                             <span className=" font-bold cursor-pointer " onClick={() => navigate("/")}>Auth</span>
//                             {!isAuth &&
//                                 <>
//                                     <span className=" font-bold cursor-pointer " onClick={() => navigate("/")}>Home</span>
//                                     <span className=" font-bold cursor-pointer " onClick={() => navigate("/about")}>About</span>
//                                 </>
//                             }
//                             {isAuth &&
//                                 <>
//                                     <span className=" font-bold cursor-pointer " onClick={() => navigate("/dashboard/userhome")}>Home</span>
//                                     <span className=" font-bold cursor-pointer " onClick={() => navigate("/dashboard/profile")}>Profile</span>
//                                     <span className=" font-bold cursor-pointer " onClick={() => navigate("/dashboard")}>Dashboard</span>
//                                 </>
//                             }

//                         </div>

//                         {/* Right: actions */}
//                         <div className="flex items-center gap-3">
//                             {/* Theme toggle */}
//                             <button
//                                 className="rounded-md p-2 hover:bg-white/10 transition"
//                                 aria-label="Toggle theme"
//                             >
//                                 <Sun className="h-4 w-4  className='cursor-pointer'" />
//                             </button>

//                             {/* Auth buttons */}

//                             {!isAuth &&
//                                 <Button
//                                     variant="ghost"
//                                     onClick={() => {
//                                         setActive("login")
//                                         navigate("/login", { replace: true })
//                                     }}
//                                     className={`px-4 cursor-pointer ${active === "login"
//                                         ? "bg-white text-black"
//                                         : "text-white hover:bg-white/10"
//                                         } `}
//                                 >
//                                     <span className='font-bold'>Login</span>
//                                 </Button>
//                             }


//                             {
//                                 isAuth &&
//                                 <span className=" font-bold cursor-pointer " >{user?.name}</span>
//                             }

//                             {!isAuth &&
//                                 <Button
//                                     variant="ghost"
//                                     onClick={() => {
//                                         setActive("signup")
//                                         navigate("/signup", { replace: true })
//                                     }}
//                                     className={`px-4 cursor-pointer ${active === "signup"
//                                         ? "bg-white text-black"
//                                         : "text-white hover:bg-white/10"
//                                         }`}
//                                 >
//                                     <span className='font-bold'>Register</span>
//                                 </Button>
//                             }

//                             {
//                                 isAuth &&
//                                 <Button
//                                     variant="ghost"
//                                     onClick={() => {
//                                         setActive("logout")
//                                         logout();
//                                         navigate("/", { replace: true })
//                                     }}
//                                     className={`px-4 cursor-pointer ${active === "logout"
//                                         ? "bg-white text-black font-bold"
//                                         : "text-white hover:bg-white/10"
//                                         }`}
//                                 >
//                                     <span className='font-bold'>Logout</span>
//                                 </Button>
//                             }

//                         </div>

//                     </div>
//                 </div>
//             </nav>

//             {/* <div  className="flex items-center gap-3" >
//                 <AlertDialog>
//                     <AlertDialogTrigger asChild>
//                         <Button  variant="outline">Show Dialog</Button>
//                     </AlertDialogTrigger>
//                     <AlertDialogContent >
//                         <AlertDialogHeader>
//                             <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
//                             <AlertDialogDescription>
//                                 This action cannot be undone. This will permanently delete your
//                                 account from our servers.
//                             </AlertDialogDescription>
//                         </AlertDialogHeader>
//                         <AlertDialogFooter>
//                             <AlertDialogCancel>Cancel</AlertDialogCancel>
//                             <AlertDialogAction >Continue</AlertDialogAction>
//                         </AlertDialogFooter>
//                     </AlertDialogContent>
//                 </AlertDialog>
//             </div> */}

//         </>
//     )
// }


import { Sun } from 'lucide-react'
import { Button } from './ui/button'
import { useNavigate } from 'react-router'
import { useEffect, useState } from 'react'
import useAuth from '@/auth/store'

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
    AlertDialogFooter,
} from './ui/alert-dialog'
import { Spinner } from './ui/spinner'


export default function Navbar() {
    const navigate = useNavigate();
    const isAuth = useAuth((state) => state.authStatus);
    const logout = useAuth((state) => state.logout);
    const user = useAuth((state) => state.user);
    const [loading, setLoading] = useState(false)
    useEffect(() => {
        if (!isAuth) {
            setLoading(false)
        }
    }, [isAuth]);
    const handleLogout = () => {
        setLoading(true)
        logout()
        if (!isAuth) {
            navigate("/", { replace: true })
        }
    }

    return (
        <>
            <nav className="sticky top-0 z-50 w-full bg-black/80 backdrop-blur border-b border-white/10 text-white">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="flex h-14 items-center justify-between">

                        {/* Left */}
                        <div className="flex items-center gap-4">
                            <div className="h-6 w-6 rounded-md bg-neutral-300 text-black flex items-center justify-center font-bold">
                                A
                            </div>

                            {!isAuth && (
                                <>
                                    <span className="cursor-pointer font-bold" onClick={() => navigate("/")}>Home</span>
                                    <span className="cursor-pointer font-bold" onClick={() => navigate("/about")}>About</span>
                                </>
                            )}

                            {isAuth && (
                                <>
                                    <span className="cursor-pointer font-bold" onClick={() => navigate("/dashboard/userhome")}>Home</span>
                                    <span className="cursor-pointer font-bold" onClick={() => navigate("/dashboard/profile")}>Profile</span>
                                    <span className="cursor-pointer font-bold" onClick={() => navigate("/dashboard")}>Dashboard</span>
                                </>
                            )}
                        </div>

                        {/* Right */}
                        <div className="flex items-center gap-3">

                            {/* Theme */}
                            <button className="rounded-md p-2 hover:bg-white/10 transition cursor-pointer font-bold">
                                <Sun className="h-4 w-4" />
                            </button>

                            {!isAuth && (
                                <>
                                    <Button
                                        variant="ghost" className='cursor-pointer font-bold'
                                        onClick={() => navigate("/login", { replace: true })}
                                    >
                                        Login
                                    </Button>

                                    <Button
                                        variant="ghost" className='cursor-pointer font-bold'
                                        onClick={() => navigate("/signup", { replace: true })}
                                    >
                                        Register
                                    </Button>
                                </>
                            )}

                            {isAuth && (
                                <>
                                    <span className="font-bold">{user?.name}</span>

                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button variant="ghost" className='cursor-pointer font-bold'><span className='font-bold'>Logout</span></Button>
                                        </AlertDialogTrigger>

                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Logout ?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    Are you sure you want to log out of your account?
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>

                                            <AlertDialogFooter>
                                                <AlertDialogCancel className='cursor-pointer'>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={handleLogout} className='cursor-pointer'>
                                                    Continue
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </>
                            )}

                        </div>
                    </div>
                </div>

            </nav>
            {loading &&
                <div className="flex flex-col items-center gap-4" >
                    <Button disabled size="sm">
                        <Spinner data-icon="inline-start" />
                        Logging out please wait.....
                    </Button>
                </div>

            }

        </>
    )
}