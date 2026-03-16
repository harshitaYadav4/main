import { useState } from "react";
import { Key, Copy } from "lucide-react";

export default function ApiKeys(){

const [key,setKey]=useState(null)

const generateKey=async()=>{

const res = await fetch("http://localhost:8000/api/generate-key",{
method:"POST"
})

const data = await res.json()

setKey(data.key)

}

return(

<div className="p-8">

<h1 className="text-2xl mb-6">API Keys</h1>

<button
onClick={generateKey}
className="bg-indigo-600 px-4 py-2 rounded"
>
Generate Key
</button>

{key && (

<div className="mt-6 bg-neutral-900 p-4 rounded flex items-center justify-between">

<div className="flex gap-2 items-center">

<Key size={18}/>
<p>{key}</p>

</div>

<Copy size={18}/>

</div>

)}

</div>

)
}