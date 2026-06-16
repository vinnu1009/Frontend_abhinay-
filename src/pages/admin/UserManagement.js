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
getAllUsers,
deleteUser
}
from "../../api/userApi";

function UserManagement(){

const [loading,setLoading]
=
useState(true);

const [users,setUsers]
=
useState([]);

useEffect(()=>{

loadUsers();

},[]);

const loadUsers =
async()=>{

try{

const response =
await getAllUsers();

setUsers(
response.data || []
);

}
catch(error){

console.log(error);

}

setLoading(false);

};

const removeUser =
async(id)=>{

if(
window.confirm(
"Delete User?"
)
){

await deleteUser(id);

loadUsers();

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

<div className="card">

<div className="card-header">

User Management

</div>

<div className="card-body">

<table
className=
"table table-bordered"
>

<thead>

<tr>

<th>ID</th>
<th>Name</th>
<th>Email</th>
<th>Role</th>
<th>Action</th>

</tr>

</thead>

<tbody>

{
users.map(user=>(

<tr key={user.id}>

<td>{user.id}</td>

<td>{user.name}</td>

<td>{user.email}</td>

<td>{user.role}</td>

<td>

<button
className=
"btn btn-danger btn-sm"
onClick={()=>
removeUser(
user.id
)
}
>

Delete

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

export default UserManagement;