import { useState } from "react";
import { motion } from "motion/react";
import { Heart, User, Lock, Eye, EyeOff } from "lucide-react";

export function RegisterScreen({ onRegister, onNavigateToLogin }) {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === confirmPassword) {
      onRegister();
    }
  };

  return (
    <div className="min-h-full bg-gradient-to-br from-pink-100 via-rose-100 to-red-100 pt-16 pb-8 px-6 relative overflow-hidden">
      {/* Logo and Title */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", duration: 1, bounce: 0.5 }}
        className="text-center mb-8 relative z-10"
      >
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mb-3 flex justify-center"
        >
          <Heart className="fill-red-500 text-red-600" size={70} />
        </motion.div>
        <h1 className="font-title text-5xl text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-pink-600 to-rose-600 mb-2">
          Heart Swipes
        </h1>
        <p className="font-gaming text-purple-600 text-lg">Create Account</p>
      </motion.div>

      {/* Register Form */}
      <motion.form
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        onSubmit={handleSubmit}
        className="max-w-sm mx-auto space-y-4 relative z-10"
      >
        {/* Name Input */}
        <div className="space-y-2">
          <label className="font-gaming text-purple-700 text-sm block">
            Name
          </label>
          <div className="relative">
            <User
              className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-400"
              size={20}
            />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full bg-white border-2 border-pink-200 rounded-2xl pl-12 pr-4 py-3.5 font-gaming text-gray-700 focus:border-pink-400 focus:outline-none shadow-lg transition-all"
              required
            />
          </div>
        </div>

        {/* Username Input */}
        <div className="space-y-2">
          <label className="font-gaming text-purple-700 text-sm block">
            Username
          </label>
          <div className="relative">
            <User
              className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-400"
              size={20}
            />
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="w-full bg-white border-2 border-pink-200 rounded-2xl pl-12 pr-4 py-3.5 font-gaming text-gray-700 focus:border-pink-400 focus:outline-none shadow-lg transition-all"
              required
            />
          </div>
        </div>

        {/* Password Input */}
        <div className="space-y-2">
          <label className="font-gaming text-purple-700 text-sm block">
            Password
          </label>
          <div className="relative">
            <Lock
              className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-400"
              size={20}
            />
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create password"
              className="w-full bg-white border-2 border-pink-200 rounded-2xl pl-12 pr-12 py-3.5 font-gaming text-gray-700 focus:border-pink-400 focus:outline-none shadow-lg transition-all"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-pink-400"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        {/* Confirm Password Input */}
        <div className="space-y-2">
          <label className="font-gaming text-purple-700 text-sm block">
            Confirm Password
          </label>
          <div className="relative">
            <Lock
              className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-400"
              size={20}
            />
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
              className="w-full bg-white border-2 border-pink-200 rounded-2xl pl-12 pr-12 py-3.5 font-gaming text-gray-700 focus:border-pink-400 focus:outline-none shadow-lg transition-all"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-pink-400"
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        {/* Register Button */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-2xl py-4 shadow-2xl hover:shadow-pink-400/50 transition-all flex items-center justify-center gap-3 relative overflow-hidden mt-6"
        >
          <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity"></div>
          <Heart className="fill-white" size={24} />
          <span className="font-bold-gaming text-xl">Register</span>
        </motion.button>

        {/* Login Link */}
        <div className="text-center pt-4">
          <p className="font-gaming text-gray-600">
            Already have an account?{" "}
            <button
              type="button"
              onClick={onNavigateToLogin}
              className="text-pink-600 hover:text-pink-700 font-bold underline"
            >
              Login
            </button>
          </p>
        </div>
      </motion.form>

      {/* Additional Decorative Hearts */}
      <motion.div
        className="absolute top-28 left-6 opacity-25 z-0"
        animate={{ rotate: [0, 15, -15, 0], y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <Heart className="fill-pink-300 text-pink-400" size={35} />
      </motion.div>
      <motion.div
        className="absolute top-36 right-10 opacity-25 z-0"
        animate={{ rotate: [0, -15, 15, 0], y: [0, 10, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      >
        <Heart className="fill-rose-300 text-rose-400" size={45} />
      </motion.div>
      <motion.div
        className="absolute bottom-28 left-10 opacity-25 z-0"
        animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <Heart className="fill-red-300 text-red-400" size={40} />
      </motion.div>
      <motion.div
        className="absolute bottom-36 right-6 opacity-25 z-0"
        animate={{ rotate: [0, -10, 10, 0], y: [0, -15, 0] }}
        transition={{ duration: 3.5, repeat: Infinity }}
      >
        <Heart className="fill-purple-300 text-purple-400" size={30} />
      </motion.div>
    </div>
  );
}
