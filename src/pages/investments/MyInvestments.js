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
getUserInvestments
}
from "../../api/investmentApi";

import {
getUserId
}
from "../../utils/auth";

function MyInvestments(){

const [loading,setLoading]
=
useState(true);

const [investments,
setInvestments]
=
useState([]);

useEffect(()=>{

loadData();

},[]);

const loadData =
async()=>{

try{

const response =
await getUserInvestments(
getUserId()
);

setInvestments(
response.data || []
);

}
catch(error){

console.log(error);

}

setLoading(false);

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

<div className="card">

<div className="card-header">

My Investments

</div>

<div className="card-body">

<table
className=
"table table-striped table-bordered"
>

<thead>

<tr>

<th>ID</th>
<th>Investment</th>
<th>Amount</th>

</tr>

</thead>

<tbody>

{
investments.map(inv=>(

<tr
key={inv.id}
>

<td>
{inv.id}
</td>

<td>
{inv.investmentId}
</td>

<td>
₹{inv.amount}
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

export default MyInvestments;