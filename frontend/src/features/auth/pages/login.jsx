import {Link} from "react-router"
import { useAuth } from "../hooks/useAuth";
import { useState } from "react";
import { useNavigate } from "react-router";

function Login() {
  
  const navigate = useNavigate()
  const {loading , handleLogin} = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async (e)=>
  {
    e.preventDefault()
    await handleLogin({email , password})
    navigate("/")
  }

  if(loading)
  {
    return(<>
    <h1>Loading</h1>
    </>)
  }
  return (
    <>
      <main className="min-h-screen w-full flex justify-center items-center px-4">
        <div className="w-full max-w-sm bg-neutral-900 border border-neutral-800 p-8 rounded-2xl flex flex-col gap-6">
          <h1 className="text-2xl font-bold text-white">Login</h1>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm text-neutral-300">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                onChange={(e)=>{setEmail(e.target.value)}}
                placeholder="enter your email"
                className="px-4 py-3 rounded-xl bg-neutral-800 text-white placeholder-neutral-500 outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-sm text-neutral-300">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="enter password"
                onChange={(e)=>{setPassword(e.target.value)}}
                className="px-4 py-3 rounded-xl bg-neutral-800 text-white placeholder-neutral-500 outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>

            <button className="mt-2 px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-medium cursor-pointer active:scale-95 transition-all duration-200">
              Login
            </button>
          </form>

          <p className="text-sm text-neutral-400 text-center">
            Don't Have an account?{" "}
            <Link to="/register" className="text-rose-500 hover:underline">
              Register
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}

export default Login;