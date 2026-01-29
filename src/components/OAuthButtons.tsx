import { motion } from 'framer-motion'
import { Button } from './ui/button'
import { Github, Mail } from 'lucide-react'
import { NavLink } from 'react-router'

export default function OAuthButtons() {
    //const BASE_URL = import.meta.env.ViTE_API_URL || "https://auth-app-backend-qivb.onrender.com";
    const BASE_URL = import.meta.env.ViTE_API_URL || "https://auth-app-backend-production-b6e5.up.railway.app";
    return (
        <>
            <motion.div whileHover={{ scale: 1.02 }}>

                <NavLink to={`${BASE_URL}/oauth2/authorization/google`}>
                    <Button
                        variant="outline"
                        className="w-full border-white/10 hover:bg-white/5 cursor-pointer"
                        type="button"
                    >
                        <Mail className="mr-2 h-4 w-4" />
                        Continue with Google
                    </Button>
                </NavLink>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02 }}>
                <NavLink to={`${BASE_URL}/oauth2/authorization/github`}>
                    <Button
                        variant="outline"
                        className="w-full border-white/10 hover:bg-white/5 cursor-pointer"
                        type="button"
                    >
                        <Github className="mr-2 h-4 w-4" />
                        Continue with GitHub
                    </Button>
                </NavLink>
            </motion.div>
        </>
    )
}
