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
transfer
}
from "../../api/bankingApi";

import {
getAccountId
}
from "../../utils/auth";

function Transfer(){

const [toAccountId,
setToAccountId]
=
useState("");

const [amount,setAmount]
=
useState("");

const [message,setMessage]
=
useState("");

const submitTransfer =
async()=>{

try{

await transfer({

fromAccountId:
getAccountId(),

toAccountId:
parseInt(
toAccountId
),

amount:
parseFloat(amount)

});

setMessage(
"Transfer Successful"
);

setAmount("");
setToAccountId("");

}
catch(error){

setMessage(
"Transfer Failed"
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

Fund Transfer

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

Beneficiary Account

</label>

<input
className="form-control"
value={toAccountId}
onChange={(e)=>
setToAccountId(
e.target.value
)
}
/>

</div>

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
"btn btn-primary"
onClick={
submitTransfer
}
>

Transfer

</button>

</div>

</div>

</div>

</div>

</div>

);

}

export default Transfer;