import useAuth from '@/auth/store';
import { motion } from 'framer-motion';
import { Navigate } from 'react-router';

export default function UserProfile() {
    const isLogin = useAuth((state) => state.checkLogin);
    const user = useAuth((state) => state.user);

    if (isLogin())
        return (
            <>
                <div className="min-h-screen bg-gradient-to-br from-black via-neutral-900 to-black p-8 text-white">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                    </motion.div>

                    {/* Profile Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="max-w-3xl mx-auto rounded-3xl bg-neutral-900/70 backdrop-blur border border-white/5 shadow-xl"
                    >
                        {/* Top Section */}
                        <div className="flex flex-col md:flex-row items-center gap-6 p-8 border-b border-white/5">
                            {/* Avatar */}
                            <div className="h-28 w-28 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center overflow-hidden">
                                {user?.image ? (
                                    <img
                                        src={user.image as string}
                                        alt={user.name as string}
                                        className="h-full w-full object-cover rounded-full"
                                    />
                                ) : (
                                    <span className="text-4xl font-bold text-black">
                                        {user?.name?.charAt(0).toUpperCase()}
                                    </span>
                                )}
                            </div>
                            {/* Basic Info */}
                            <div className="text-center md:text-left">
                                <h2 className="text-2xl font-semibold">{user?.name}</h2>
                                <p className="text-neutral-400">{user?.email}</p>
                                {user?.enabled &&
                                    <span className="mt-2 inline-block text-xs px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400">
                                        Active User
                                    </span>
                                }
                            </div>
                        </div>

                        {/* Details Section */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8">
                            <InfoItem label="User ID" value={user?.id as string} />
                            <InfoItem label="Email" value={user?.email as string} />
                            <InfoItem label="Account Status" value="Active" />
                            <InfoItem label="Role" value="User" />
                        </div>

                        {/* Actions */}
                        <div className="flex justify-end gap-4 p-8 border-t border-white/5">
                            <button className="px-5 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition">
                                Edit Profile
                            </button>
                            <button className="px-5 py-2 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition">
                                Logout
                            </button>
                        </div>
                    </motion.div>
                </div>
            </>
        )
    else
        return (
            <>
                <Navigate to="/login" />
            </>
        )
}
function InfoItem({ label, value }: { label: string; value: string }) {
    return (
        <div className="rounded-xl bg-white/5 p-4">
            <p className="text-xs text-neutral-400 mb-1">{label}</p>
            <p className="text-sm font-medium">{value}</p>
        </div>
    );
}
