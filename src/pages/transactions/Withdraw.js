import React,
{
useState
}
from "react";

import Navbar
from "../../components/Navbar";

import Sidebar
from "../../components/Sidebar";

import {
withdraw
}
from "../../api/bankingApi";

import {
getAccountId
}
from "../../utils/auth";

function Withdraw(){

const [amount,setAmount]
=
useState("");

const [message,setMessage]
=
useState("");

const submitWithdraw =
async()=>{

try{

await withdraw({

accountId:
getAccountId(),

amount:
parseFloat(amount)

});

setMessage(
"Withdrawal Successful"
);

setAmount("");

}
catch(error){

setMessage(
"Withdrawal Failed"
);

}

};

return(

<div>

<Navbar/>

<div className="d-flex">

<Sidebar/>

<div className="container p-4">

<div className="card">

<div className="card-header">

Withdraw Money

</div>

<div className="card-body">

{
message &&
<div
className="alert alert-info"
>
{message}
</div>
}

<div className="form-group">

<label>
Amount
</label>

<input
type="number"
className="form-control"
value={amount}
onChange={(e)=>
setAmount(
e.target.value
)
}
/>

</div>

<button
className=
"btn btn-danger"
onClick={
submitWithdraw
}
>

Withdraw

</button>

</div>

</div>

</div>

</div>

</div>

);

}

export default Withdraw;