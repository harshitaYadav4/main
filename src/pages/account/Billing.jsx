export default function Billing(){

return(

<div className="p-8">

<h1 className="text-2xl mb-6">
Billing & Plans
</h1>

<div className="grid grid-cols-3 gap-6">

<div className="bg-neutral-900 p-6 rounded-xl">
<h3>Starter</h3>
<p>1000 API Calls</p>
<button className="mt-4 bg-indigo-600 px-4 py-2 rounded">
Buy
</button>
</div>

<div className="bg-neutral-900 p-6 rounded-xl">
<h3>Pro</h3>
<p>10,000 API Calls</p>
<button className="mt-4 bg-indigo-600 px-4 py-2 rounded">
Buy
</button>
</div>

<div className="bg-neutral-900 p-6 rounded-xl">
<h3>Enterprise</h3>
<p>Unlimited</p>
<button className="mt-4 bg-indigo-600 px-4 py-2 rounded">
Contact
</button>
</div>

</div>

</div>

)
}