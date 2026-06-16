import React, {
useState
}
from "react";

import {
verifyOtp
}
from "../../api/authApi";

function VerifyOtp(props) {

const [otp,setOtp]
=
useState("");

const [message,
setMessage]
=
useState("");

const verify = () => {

const request = {

userId:
localStorage.getItem(
"tempUserId"
),

otp: otp

};

verifyOtp(request)

.then(res => {

localStorage.setItem(
"token",
res.data.token
);

localStorage.setItem(
"role",
res.data.role
);

localStorage.setItem(
"userId",
res.data.userId
);

if(
res.data.accountId
){

localStorage.setItem(
"accountId",
res.data.accountId
);

}

setMessage(
"OTP Verified"
);

if(res.data.role === "ADMIN"){
    props.history.push("/admin");
}
else if(res.data.role === "USER"){
    props.history.push("/dashboard");
}

})

.catch(() => {

setMessage(
"Invalid OTP"
);

});

};

return (

<div className="container mt-5">

<div className="row justify-content-center">

<div className="col-md-4">

<div className="card">

<div className="card-header">

Verify OTP

</div>

<div className="card-body">

{
message &&
<div
className=
"alert alert-info"
>

{message}

</div>
}

<div className="form-group">

<label>

Enter OTP

</label>

<input
className=
"form-control"
value={otp}
onChange={(e)=>
setOtp(
e.target.value
)
}
/>

</div>

<button
className=
"btn btn-primary btn-block"
onClick={verify}
>

Verify OTP

</button>

<hr/>

<div
className=
"text-center"
>

<small>

Development Mode:
Use generated OTP
from backend

</small>

</div>

</div>

</div>

</div>

</div>

</div>

);

}

export default VerifyOtp;