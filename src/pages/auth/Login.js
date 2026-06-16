import React, { useState } from "react";

import {
Link
}
from "react-router-dom";

import {
loginUser
}
from "../../api/authApi";

function Login(props) {

const [form, setForm] = useState({
name: "",
password: ""
});

const [error, setError] =
useState("");

const handleChange = e => {

setForm({
...form,
[e.target.name]:
e.target.value
});

};

const submitLogin = () => {

setError("");

loginUser(form)

.then(res => {

if (
res.data &&
res.data.userId
) {

localStorage.setItem(
"tempUserId",
res.data.userId
);

props.history.push(
"/verify-otp"
);

}

})

.catch(() => {

setError(
"Invalid Credentials"
);

});

};

return (

<div className="container mt-5">

<div className="row justify-content-center">

<div className="col-md-5">

<div className="card">

<div className="card-header">

<h3>
Login
</h3>

</div>

<div className="card-body">

{
error &&
<div
className=
"alert alert-danger"
>
{error}
</div>
}

<div className="form-group">

<label>
Username
</label>

<input
type="text"
name="name"
className="form-control"
onChange={handleChange}
/>

</div>

<div className="form-group">

<label>
Password
</label>

<input
type="password"
name="password"
className="form-control"
onChange={handleChange}
/>

</div>

<button
className=
"btn btn-primary btn-block"
onClick={submitLogin}
>

Login

</button>

<hr/>

<Link
to="/register"
className=
"btn btn-success btn-block"
>

Create Account

</Link>

</div>

</div>

</div>

</div>

</div>

);

}

export default Login;