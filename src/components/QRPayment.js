import React,{
useState
}
from "react";

function QRPayment(){

const [amount,setAmount]
=
useState("");

const [status,setStatus]
=
useState("");

const makePayment = () => {

setStatus(
`Payment Successful
Reference: QR20260001`
);

};

return(

<div className="container">

<div className="card">

<div className="card-body">

<h4>

QR Payment

</h4>

<div
className="text-center"
>

<img
alt="qr"
width="250"
height="250"
src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=FinGeniePayment"
/>

</div>

<input
className="form-control mt-3"
placeholder="Enter Amount"
value={amount}
onChange={(e)=>
setAmount(e.target.value)
}
/>

<button
className="btn btn-success mt-3"
onClick={makePayment}
>

Pay

</button>

{
status &&

<div
className=
"alert alert-success mt-3"
>

{status}

</div>

}

</div>

</div>

</div>

);
}

export default QRPayment;