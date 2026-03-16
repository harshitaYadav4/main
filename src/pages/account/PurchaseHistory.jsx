export default function PurchaseHistory(){

return(

<div className="p-8">

<h1 className="text-2xl mb-6">
Purchase History
</h1>

<table className="w-full">

<thead>

<tr className="text-left">
<th>Date</th>
<th>Plan</th>
<th>Amount</th>
<th>Status</th>
</tr>

</thead>

<tbody>

<tr>
<td>12 Mar</td>
<td>Pro Plan</td>
<td>$49</td>
<td className="text-green-500">Paid</td>
</tr>

</tbody>

</table>

</div>

)
}