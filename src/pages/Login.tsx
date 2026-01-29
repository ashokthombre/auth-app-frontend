import { motion } from "framer-motion"
import { ArrowRight, Lock, Mail,  AlertCircleIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { useState } from "react"
import type { LoginData } from "@/models/LoginData"
import toast from "react-hot-toast"
import { Spinner } from "@/components/ui/spinner"
import axios from "axios"
import { useNavigate } from "react-router"
import { Alert, AlertTitle } from "@/components/ui/alert"
import useAuth from "@/auth/store"
import OAuthButtons from "@/components/OAuthButtons"


export default function Login() {

  const [loginData, setLoginData] = useState<LoginData>({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<any>(null);
  const navigate = useNavigate();
   const login=useAuth((state)=>state.login);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
   // console.log(e.target.name);
 //   console.log(e.target.value);
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    })
  }


  const handleLoginForm = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
   // console.log(loginData);
    if (loginData.email.trim() === "" || loginData.password.trim() === "") {
      toast.error("All fields are required")
      return;
    }

    try {
      setLoading(true);

     await login(loginData);
      toast.success("User  Logged in successfully..");
      setLoginData({
        email: "",
        password: ""
      });
      setLoading(false)
      navigate("/dashboard",{replace:true});

    } catch (error:unknown) {
      if (axios.isAxiosError(error)) {
        //  setError(error.response?.data)
        const message =
          error.response?.data?.message ||
          "Login failed";
        setError(message)
        toast.error(error.message);
        console.error("API Error:", error.response);

      } else {
        toast.error("Unexpected error occurred");
        console.error("Unknown error:", error);
      }
    } finally {
      setLoading(false);
    }
  }




  return (
    <div className="relative flex min-h-screen items-center justify-center  px-4 overflow-hidden  bg-black/80 backdrop-blur">

      {/* Background glow */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-white/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-[120px]" />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md"
      >
        <Card className="mt-5 bg-neutral-900/80 backdrop-blur-xl text-white border border-white/10 shadow-2xl rounded-2xl  bg-black/80 backdrop-blur">

          {/* Header */}
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl font-semibold tracking-tight">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-sm text-white-500">
              Login to your account.
            </CardDescription>
            {
              error &&
              <Alert variant="destructive" className="max-w-md">
                <AlertCircleIcon />
                <AlertTitle>{error}</AlertTitle>
               
              </Alert>
            }
          </CardHeader>
          {loading &&
            <div className="mt-2 flex justify-center text-center">
              <Spinner />
            </div>
          }
          {/* Content */}
          <form onSubmit={handleLoginForm}  >
            <CardContent className="space-y-5">

              {/* Email */}
              {loginData.email}
              <div className="space-y-1">
                <label className="text-sm text-neutral-300">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <Input
                    type="email"
                    placeholder="ashoka@gmail.com"
                    className="pl-10 bg-zinc-800/80 border-zinc-700 text-white placeholder:text-zinc-400 focus-visible:ring-1 focus-visible:ring-white transition"
                    name="email"
                    value={loginData.email}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Password */}
              {loginData.password}
              <div className="space-y-1">
                <label className="text-sm text-neutral-300">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <Input
                    type="password"
                    placeholder="••••••••"
                    className="pl-10 bg-zinc-800/80 border-zinc-700 text-white placeholder:text-zinc-400 focus-visible:ring-1 focus-visible:ring-white transition"
                    name="password"
                    value={loginData.password}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Sign in */}
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button className="w-full bg-white text-black hover:bg-neutral-200 cursor-pointer" disabled={loading} >
                  Login
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </motion.div>

              {/* Divider */}
              <div className="relative">
                <Separator className="bg-white/10" />
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-neutral-900 px-3 text-xs text-neutral-400">
                  or
                </span>
              </div>

              {/* OAuth */}
              {/* <motion.div whileHover={{ scale: 1.02 }}>
                <Button
                  variant="outline"
                  className="w-full border-white/10 hover:bg-white/5 cursor-pointer"
                  type="button"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  Continue with Google
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }}>
                <Button
                  variant="outline"
                  className="w-full border-white/10 hover:bg-white/5 cursor-pointer"
                  type="button"
                >
                  <Github className="mr-2 h-4 w-4" />
                  Continue with GitHub
                </Button>
              </motion.div> */}
              <OAuthButtons/>

            </CardContent>
          </form>

          {/* Footer */}
          <CardFooter className="flex justify-between text-sm text-neutral-400">
            <button className="hover:text-white transition cursor-pointer">
              Create account
            </button>
            <button className="hover:text-white transition cursor-pointer">
              Forgot password?
            </button>
          </CardFooter>

        </Card>
      </motion.div>
    </div>
  )
}
