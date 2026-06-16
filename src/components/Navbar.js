import React from "react";

import {
logout
}
from "../utils/auth";

import NotificationCenter
from "./NotificationCenter";

function Navbar(){

return(

<nav
className=
"navbar navbar-expand-lg navbar-light bg-light"
>

<a
href="/"
className="navbar-brand"
>

FinGenie Bank

</a>

<div className="ml-auto d-flex">

<NotificationCenter/>

<button
className=
"btn btn-danger ml-3"
onClick={logout}
>

Logout

</button>

</div>

</nav>

);

}

export default Navbar;