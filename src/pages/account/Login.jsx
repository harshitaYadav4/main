import { useState } from "react";
import { motion } from "framer-motion";

export default function Login() {

const [email,setEmail]=useState("")
const [password,setPassword]=useState("")

const handleSubmit=(e)=>{
e.preventDefault()

fetch("http://localhost:8000/auth/login",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({email,password})
})
}

return(

<div className="min-h-screen flex items-center justify-center bg-neutral-950">

<motion.form
initial={{opacity:0,y:30}}
animate={{opacity:1,y:0}}
onSubmit={handleSubmit}
className="bg-neutral-900 p-8 rounded-xl w-[420px]"
>

<h2 className="text-white text-2xl mb-6">Login</h2>

<input
className="w-full p-3 bg-neutral-800 rounded-lg mb-4"
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
className="w-full p-3 bg-neutral-800 rounded-lg mb-4"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button className="w-full bg-indigo-600 p-3 rounded-lg">
Login
</button>

</motion.form>

</div>

)
}