import useAuth from '@/auth/store';
import { Button } from '@/components/ui/button';
import { getCurrentUser } from '@/services/AuthService';
import { motion } from 'framer-motion';



import { Navigate } from 'react-router';




const projects = [
{ name: "Project Alpha", status: "Active", owner: "Aditi", updated: "Today" },
{ name: "Campaign Nova", status: "Active", owner: "Rohit", updated: "2d ago" },
{ name: "Archive 2024", status: "Archived", owner: "Neha", updated: "1w ago" },
{ name: "Website Redesign", status: "Active", owner: "Arjun", updated: "3h ago" },
];

export default function Dashboard() {
 

    const userDetails=useAuth(state=>state.user);

    const getUser= async ()=>{
           
        try {
             await getCurrentUser(userDetails?.email as string);
         //   console.log(response);
        } catch (error) {
            console.log(error)
        }

    }


  const isLogin=useAuth((state)=>state.authStatus);
 if(isLogin)
  return (
     <div className="min-h-screen bg-gradient-to-br from-black via-neutral-900 to-black p-8 text-white">


                {/* Projects Table */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl bg-neutral-900/70 backdrop-blur border border-white/5 p-6 shadow-xl"
                >
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex gap-2">
                            <button className="px-3 py-1 text-xs rounded-full bg-white/10">All</button>
                            <button className="px-3 py-1 text-xs rounded-full bg-white/5 text-neutral-400">Active</button>
                            <button className="px-3 py-1 text-xs rounded-full bg-white/5 text-neutral-400">Archived</button>
                        </div>
                        <span className="text-xs text-neutral-400">Showing {projects.length} results</span>
                    </div>


                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="text-neutral-400 border-b border-white/10">
                                <tr>
                                    <th className="py-3 text-left">Name</th>
                                    <th className="py-3 text-left">Status</th>
                                    <th className="py-3 text-left">Owner</th>
                                    <th className="py-3 text-right">Updated</th>
                                </tr>
                            </thead>
                            <tbody>
                                {projects.map((p, i) => (
                                    <motion.tr
                                        key={p.name}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.1 * i }}
                                        className="border-b border-white/5 hover:bg-white/5 transition"
                                    >
                                        <td className="py-3">{p.name}</td>
                                        <td className="py-3">
                                            <span
                                                className={`px-2 py-1 rounded-full text-xs ${p.status === "Active"
                                                        ? "bg-emerald-500/10 text-emerald-400"
                                                        : "bg-neutral-500/10 text-neutral-400"
                                                    }`}
                                            >
                                                {p.status}
                                            </span>
                                        </td>
                                        <td className="py-3">{p.owner}</td>
                                        <td className="py-3 text-right text-neutral-400">{p.updated}</td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>

                <Button onClick={getUser} >Get User</Button>
     </div>
  )
  else return(
  <>
           <Navigate to={'/login'}/>                   
  </>
  )
}
