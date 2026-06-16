import React from "react";

import Navbar
from "../../components/Navbar";

import Sidebar
from "../../components/Sidebar";

function FraudMonitoring(){

const alerts = [

{
id:1,
severity:"HIGH",
message:
"Multiple failed OTP attempts"
},

{
id:2,
severity:"MEDIUM",
message:
"Login from unknown location"
},

{
id:3,
severity:"HIGH",
message:
"Transfer above ₹2,50,000"
},

{
id:4,
severity:"LOW",
message:
"Multiple withdrawals in one day"
}

];

return(

<div>

<Navbar/>

<div className="d-flex">

<Sidebar/>

<div className="container-fluid p-4">

<div className="card">

<div
className=
"card-header bg-danger text-white"
>

Fraud Monitoring Center

</div>

<div className="card-body">

<table
className=
"table table-bordered"
>

<thead>

<tr>

<th>ID</th>
<th>Severity</th>
<th>Alert</th>

</tr>

</thead>

<tbody>

{
alerts.map(alert=>(

<tr key={alert.id}>

<td>{alert.id}</td>

<td>

{
alert.severity==="HIGH" &&

<span
className=
"badge badge-danger"
>
HIGH
</span>
}

{
alert.severity==="MEDIUM" &&

<span
className=
"badge badge-warning"
>
MEDIUM
</span>
}

{
alert.severity==="LOW" &&

<span
className=
"badge badge-success"
>
LOW
</span>
}

</td>

<td>

{alert.message}

</td>

</tr>

))
}

</tbody>

</table>

</div>

</div>

<div className="card mt-4">

<div className="card-header">

Fraud Prevention Suggestions

</div>

<div className="card-body">

<ul>

<li>
Enable device fingerprinting
</li>

<li>
Enable transaction velocity checks
</li>

<li>
Add geolocation anomaly detection
</li>

<li>
Introduce beneficiary cooling period
</li>

<li>
Enable account freeze mechanism
</li>

<li>
Implement risk scoring
</li>

</ul>

</div>

</div>

</div>

</div>

</div>

);

}

export default FraudMonitoring;