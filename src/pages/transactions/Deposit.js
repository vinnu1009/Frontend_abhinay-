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
deposit
}
from "../../api/bankingApi";

import {
getAccountId
}
from "../../utils/auth";

function Deposit(){

const [amount,setAmount]
=
useState("");

const [message,setMessage]
=
useState("");

const submitDeposit =
async()=>{

try{

await deposit({

accountId:
getAccountId(),

amount:
parseFloat(amount)

});

setMessage(
"Deposit Successful"
);

setAmount("");

}
catch(error){

setMessage(
"Deposit Failed"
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

Deposit Money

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
"btn btn-success"
onClick={
submitDeposit
}
>

Deposit

</button>

</div>

</div>

</div>

</div>

</div>

);

}

export default Deposit;