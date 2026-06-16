import React,
{
useState,
useEffect
}
from "react";

import Navbar
from "../../components/Navbar";

import Sidebar
from "../../components/Sidebar";

import Loader
from "../../components/Loader";

import {
getAllInvestments,
addUserInvestment
}
from "../../api/investmentApi";

import {
getAccountId
}
from "../../utils/auth";

function InvestmentDashboard(){

const [loading,setLoading]
=
useState(true);

const [investments,
setInvestments]
=
useState([]);

const [amounts,
setAmounts]
=
useState({});

const [message,
setMessage]
=
useState("");

useEffect(()=>{

loadInvestments();

},[]);

const loadInvestments =
async()=>{

try{

const response =
await getAllInvestments();

setInvestments(
response.data || []
);

}
catch(error){

console.log(error);

}

setLoading(false);

};

const invest =
async(investmentId)=>{

try{

await addUserInvestment({

accountId:
getAccountId(),

investmentId:
investmentId,

amount:
parseFloat(
amounts[investmentId]
|| 0
)

});

setMessage(
"Investment Added Successfully"
);

}
catch(error){

setMessage(
"Investment Failed"
);

}

};

if(loading){

return <Loader/>;

}

return(

<div>

<Navbar/>

<div className="d-flex">

<Sidebar/>

<div className="container-fluid p-4">

{
message &&
<div
className=
"alert alert-info"
>
{message}
</div>
}

<div className="card">

<div className="card-header">

Available Investments

</div>

<div className="card-body">

<table
className=
"table table-bordered"
>

<thead>

<tr>

<th>ID</th>
<th>Type</th>
<th>Risk</th>
<th>Amount</th>
<th>Action</th>

</tr>

</thead>

<tbody>

{
investments.map(inv=>(

<tr
key={
inv.investmentId
}
>

<td>
{inv.investmentId}
</td>

<td>
{inv.type}
</td>

<td>
{inv.riskLevel}
</td>

<td>

<input
type="number"
className=
"form-control"
onChange={(e)=>
setAmounts({

...amounts,

[inv.investmentId]:
e.target.value

})
}
/>

</td>

<td>

<button
className=
"btn btn-success"
onClick={()=>
invest(
inv.investmentId
)
}
>

Invest

</button>

</td>

</tr>

))
}

</tbody>

</table>

</div>

</div>

</div>

</div>

</div>

);

}

export default InvestmentDashboard;