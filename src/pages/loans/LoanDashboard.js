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

import FraudAlertPanel
from "../../components/FraudAlertPanel";

import {
getLoansByUserId
}
from "../../api/loanApi";

import {
getUserId
}
from "../../utils/auth";

function LoanDashboard(){

const [loading,setLoading]
=
useState(true);

const [loans,setLoans]
=
useState([]);

useEffect(()=>{

loadLoans();

},[]);

const loadLoans =
async()=>{

try{

const response =
await getLoansByUserId(
getUserId()
);

setLoans(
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

<div className="row">

<div className="col-md-8">

<div className="card">

<div className="card-header">

Loan Applications

</div>

<div className="card-body">

<table
className=
"table table-bordered"
>

<thead>

<tr>

<th>ID</th>
<th>Amount</th>
<th>Tenure</th>
<th>Status</th>

</tr>

</thead>

<tbody>

{
loans.map(loan=>(

<tr
key={loan.loanId}
>

<td>
{loan.loanId}
</td>

<td>
₹{loan.amount}
</td>

<td>
{loan.tenureMonths}
Months
</td>

<td>

{
loan.status === "APPROVED" &&
<span className="badge badge-success">
Approved
</span>
}

{
loan.status === "PENDING" &&
<span className="badge badge-warning">
Pending
</span>
}

{
loan.status === "REJECTED" &&
<span className="badge badge-danger">
Rejected
</span>
}

</td>

</tr>

))
}

</tbody>

</table>

</div>

</div>

</div>

<div className="col-md-4">

<FraudAlertPanel/>

<div className="card mt-3">

<div className="card-header">

Loan Insights

</div>

<div className="card-body">

<ul>

<li>
Improve credit score for lower interest rates
</li>

<li>
Maintain transaction consistency
</li>

<li>
Avoid excessive withdrawals
</li>

<li>
Keep investments active
</li>

</ul>

</div>

</div>

</div>

</div>

</div>

</div>

</div>

);

}

export default LoanDashboard;