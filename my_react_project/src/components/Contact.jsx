import { useState } from "react"

function Contact(){
    const [email,setEmail]=useState("")
    return(
      <form>
        <label>Email</label>
        <input onChange={setEmail} id="emailId" type="email" placeholder="email@gmail.com" />
      </form>
    )
}

export default Contact




























// function Contact() {
//   const contact = ["ajidoje", "oijdfioe"];

//   contact.map((name) => {
//     console.log(name);
//   });
// }

// Contact();