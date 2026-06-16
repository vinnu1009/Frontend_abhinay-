import React,{
useState
}
from "react";

import {
withRouter
}
from "react-router-dom";

function ChatBot(props){

const [message,setMessage]
=
useState("");

const [chat,setChat]
=
useState([]);

const processMessage = () => {

let response =
"Sorry, I didn't understand.";

if(
message.toLowerCase()
.includes("loan")
){

response =
"Opening Loan Dashboard";

props.history.push("/loans");

}

else if(
message.toLowerCase()
.includes("investment")
){

response =
"Opening Investment Panel";

props.history.push(
"/investments"
);

}

else if(
message.toLowerCase()
.includes("transaction")
){

response =
"Opening Transactions";

props.history.push(
"/transactions"
);

}

else if(
message.toLowerCase()
.includes("dashboard")
){

response =
"Opening Dashboard";

props.history.push(
"/dashboard"
);

}

else if(
message.toLowerCase()
.includes("qr")
){

response =
"Opening QR Payment";

props.history.push(
"/qr-payment"
);

}

setChat([
...chat,
{
user:message,
bot:response
}
]);

setMessage("");

};

return(

<div
style={{
position:"fixed",
bottom:"20px",
right:"20px",
width:"300px",
zIndex:"999"
}}
>

<div className="card">

<div className="card-header bg-primary text-white">

FinGenie Assistant

</div>

<div
className="card-body"
style={{
height:"250px",
overflowY:"auto"
}}
>

{
chat.map((c,index)=>(

<div key={index}>

<b>You:</b>

{c.user}

<br/>

<b>Bot:</b>

{c.bot}

<hr/>

</div>

))
}

</div>

<div className="card-footer">

<input
className="form-control mb-2"
placeholder="Ask anything..."
value={message}
onChange={(e)=>
setMessage(e.target.value)
}
/>

<button
className="btn btn-primary btn-block"
onClick={processMessage}
>

Send

</button>

</div>

</div>

</div>

);
}

export default withRouter(ChatBot);