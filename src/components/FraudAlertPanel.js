import React from "react";

function FraudAlertPanel() {

const alerts = [

{
id:1,
message:"Multiple withdrawals detected"
},

{
id:2,
message:"Login from unknown device"
},

{
id:3,
message:"High value transfer initiated"
}

];

return (

<div className="card mb-3">

<div className="card-header bg-warning">

Fraud Alerts

</div>

<div className="card-body">

<ul className="list-group">

{
alerts.map(alert => (

<li
key={alert.id}
className="list-group-item"
>

⚠ {alert.message}

</li>

))
}

</ul>

</div>

</div>

);
}

export default FraudAlertPanel;