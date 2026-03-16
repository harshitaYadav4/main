export default function Usage(){

return(

<div className="p-8">

<h1 className="text-2xl mb-6">
API Usage
</h1>

<div className="grid grid-cols-3 gap-6">

<div className="bg-neutral-900 p-6 rounded">
<h3>Fraud Detection Model</h3>
<p>Usage: 2300</p>
</div>

<div className="bg-neutral-900 p-6 rounded">
<h3>Tampering Detection</h3>
<p>Usage: 2100</p>
</div>

<div className="bg-neutral-900 p-6 rounded">
<h3>OCR Extraction</h3>
<p>Usage: 2600</p>
</div>

</div>

</div>

)
}