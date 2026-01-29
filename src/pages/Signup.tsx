import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { AlertCircleIcon, Lock, Mail, User } from "lucide-react"
import { NavLink, useNavigate } from "react-router"
import { useState } from "react"
import toast from "react-hot-toast"
import type { RegisterData } from "@/models/RegisterData"
import { registerUser } from "@/services/AuthService"
import { Spinner } from "@/components/ui/spinner"

import axios from "axios"
import { Alert, AlertTitle } from "@/components/ui/alert"




export default function Signup() {

  const [data, setData] = useState<RegisterData>({
    name: "",
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // console.log(e.target.name);
    // console.log(e.target.value);
    setData({
      ...data,
      [e.target.name]: e.target.value
    })
  }

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (data.name.trim() === "" || data.email.trim() === "" || data.password.trim() === "") {
      toast.error("All fields are required")
      return;
    }
    // console.log(data);

    try {
      setLoading(true);
     await registerUser(data);
      //console.log(result);
      toast.success("User registered successfully..");
      setData({
        name: "",
        email: "",
        password: ""
      });
      setLoading(false)
      navigate("/login",{replace:true});
    } catch (error:unknown) {
      if (axios.isAxiosError(error)) {
        console.log(error);
        const message =
          error.response?.data?.message ||
          "User Registration Failed..";
        setError(message);
        toast.error(error.message);
        console.error("API Error:", error);

      } else {
        toast.error("Unexpected error occurred");
        console.error("Unknown error:", error);
      }
    } finally {
      setLoading(false);
    }

  }


  return (

    <div className="relative flex min-h-screen items-center justify-center bg-black px-4 overflow-hidden">

      {/* Background glow */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-white/10 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-[140px]" />

      {/* Card animation */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md"
      >
        <Card className="mt-5 bg-neutral-900/80 backdrop-blur-xl text-white border border-white/10 shadow-2xl rounded-2xl  bg-black/80 backdrop-blur">
          <CardContent className="p-8 space-y-6">
            {/* Header */}


            <div className="space-y-1 text-center">
              <h1 className="text-2xl font-semibold tracking-tight">
                Create your account .
              </h1>
              <p className="text-sm text-zinc-400">
                Start building faster.
              </p>
              {
                error &&
                <Alert variant="destructive" className="max-w-md">
                  <AlertCircleIcon />
                  <AlertTitle>{error}</AlertTitle>

                </Alert>
              }
              {loading &&
                <div className="mt-2 flex justify-center text-center">
                  <Spinner />
                </div>
              }
            </div>


            <form onSubmit={handleFormSubmit}>
              {/* Name */}
              {data.name}
              <div className="space-y-2">
                <label className="text-sm text-white">Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                  <Input
                    placeholder="Your name"
                    className="pl-10 bg-zinc-800/80 border-zinc-700 text-white placeholder:text-zinc-400 focus-visible:ring-1 focus-visible:ring-white transition"
                    //   value={data.name}
                    // onChange={(e)=>setData({...data, name: e.target.value})}
                    name="name"
                    value={data.name}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Email */}
              {data.email}
              <div className="space-y-2 mt-5">
                <label className="text-sm text-white">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                  <Input
                    placeholder="you@example.com"
                    className="pl-10  bg-zinc-800/80 border-zinc-700 text-white placeholder:text-zinc-400 focus-visible:ring-1 focus-visible:ring-white transition"
                    // value={data.email}
                    // onChange={(e)=>setData({...data, email: e.target.value})}
                    name="email"
                    value={data.email}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Password */}
              {data.password}
              <div className="space-y-2 mt-5">
                <label className="text-sm text-white">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                  <Input
                    type="password"
                    placeholder="••••••••"
                    className="pl-10 bg-zinc-800/80 border-zinc-700 text-white placeholder:text-zinc-400 focus-visible:ring-1 focus-visible:ring-white transition"
                    name="password"
                    value={data.password}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Create account */}
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button className=" mt-5 w-full bg-white text-black hover:bg-zinc-200 cursor-pointe mt-5" disabled={loading}>
                  Create account
                </Button>
              </motion.div>
            </form>

            {/* Divider */}
            <div className="relative flex items-center">
              <div className="flex-grow border-t border-zinc-700" />
              <span className="mx-3 text-xs text-zinc-400">or</span>
              <div className="flex-grow border-t border-zinc-700" />
            </div>

            {/* OAuth */}
            <motion.div whileHover={{ scale: 1.02 }}>
              <Button
                variant="outline"
                className="w-full bg-zinc-800 border-zinc-700 text-white hover:bg-zinc-700 cursor-pointer"
              >
                <Mail className="mr-2 h-4 w-4" />
                Continue with Google
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02 }}>
              <Button
                variant="outline"
                className="w-full bg-zinc-800 border-zinc-700 text-white hover:bg-zinc-700 cursor-pointer"

              >
                <svg
                  className="mr-2 h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"

                >
                  <path d="M12 .5C5.73.5.5 5.74.5 12.02c0 5.11 3.29 9.44 7.86 10.97.58.11.79-.25.79-.56v-2.02c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.27-1.68-1.27-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.67 1.25 3.32.95.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.3 1.18-3.11-.12-.29-.51-1.45.11-3.02 0 0 .97-.31 3.18 1.18a10.9 10.9 0 012.9-.39c.99 0 1.99.13 2.9.39 2.21-1.49 3.18-1.18 3.18-1.18.62 1.57.23 2.73.11 3.02.73.81 1.18 1.85 1.18 3.11 0 4.43-2.69 5.41-5.25 5.69.41.35.78 1.04.78 2.1v3.12c0 .31.21.68.8.56A11.52 11.52 0 0023.5 12C23.5 5.74 18.27.5 12 .5z" />
                </svg>
                Continue with GitHub
              </Button>
            </motion.div>

            {/* Footer */}
            <NavLink to="/login" replace={true} >
              <p className="text-sm text-zinc-400 text-center hover:text-white transition cursor-pointer">
                Already have an account?
              </p>
            </NavLink>

          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
