import { useState } from "react";

export default function Register(){

const [form,setForm]=useState({
name:"",
email:"",
password:"",
company:""
})

const submit=(e)=>{
e.preventDefault()

fetch("http://localhost:8000/auth/register",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(form)
})
}

return(

<div className="min-h-screen flex items-center justify-center bg-neutral-950">

<form
onSubmit={submit}
className="bg-neutral-900 p-8 rounded-xl w-[420px]"
>

<h2 className="text-white text-2xl mb-6">
Create Account
</h2>

<input
className="w-full p-3 bg-neutral-800 rounded mb-3"
placeholder="Name"
onChange={(e)=>setForm({...form,name:e.target.value})}
/>

<input
className="w-full p-3 bg-neutral-800 rounded mb-3"
placeholder="Email"
onChange={(e)=>setForm({...form,email:e.target.value})}
/>

<input
type="password"
className="w-full p-3 bg-neutral-800 rounded mb-3"
placeholder="Password"
onChange={(e)=>setForm({...form,password:e.target.value})}
/>

<input
className="w-full p-3 bg-neutral-800 rounded mb-3"
placeholder="Company"
/>

<button className="w-full bg-indigo-600 p-3 rounded-lg">
Register
</button>

</form>

</div>

)
}