import React, {
useState
}
from "react";

import {
registerUser
}
from "../../api/authApi";

function Register(props) {

const [form, setForm] =
useState({

name: "",
email: "",
password: "",
roles: "USER",
phone: ""

});

const [message, setMessage]
=
useState("");

const handleChange = e => {

setForm({

...form,

[e.target.name]:
e.target.value

});

};

const register = () => {

registerUser(form)

.then(() => {

setMessage(
"Registration Successful"
);

setTimeout(() => {

props.history.push("/");

}, 1500);

})

.catch(() => {

setMessage(
"Registration Failed"
);

});

};

return (

<div className="container mt-4">

<div className="row justify-content-center">

<div className="col-md-6">

<div className="card">

<div className="card-header">

<h3>

Register User

</h3>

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
Full Name
</label>

<input
name="name"
className="form-control"
onChange={handleChange}
/>

</div>

<div className="form-group">

<label>
Email
</label>

<input
name="email"
className="form-control"
onChange={handleChange}
/>

</div>

<div className="form-group">

<label>
Phone
</label>

<input
name="phone"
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

<div className="form-group">

<label>
Role
</label>

<select
name="roles"
className="form-control"
onChange={handleChange}
>

<option value="USER">

USER

</option>

<option value="ADMIN">

ADMIN

</option>

</select>

</div>

<button
className=
"btn btn-success btn-block"
onClick={register}
>

Register

</button>

</div>

</div>

</div>

</div>

</div>

);

}

export default Register;