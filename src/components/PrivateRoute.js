import React from "react";

import {
Route,
Redirect
}
from "react-router-dom";

import {
isAuthenticated,
getRole
}
from "../utils/auth";

function PrivateRoute({
component:Component,
role,
...rest
}) {

return (

<Route
{...rest}
render={props => {

if(!isAuthenticated()){

return (
<Redirect to="/" />
);
}

if(
role &&
getRole() !== role
){

return (
<Redirect to="/" />
);

}

return (
<Component {...props}/>
);

}}
/>

);
}

export default PrivateRoute;