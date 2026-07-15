import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../../services/authService";
import { AuthContext } from "../../contexts/AuthContext";

import {
  FaCar,
  FaLock,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";

import { motion } from "framer-motion";


export default function Login() {


  const navigate = useNavigate();

  const { login } = useContext(AuthContext);


  const [form,setForm] = useState({

    email:"",
    password:"",

  });


  const [loading,setLoading] = useState(false);



  const handleChange=(e)=>{

    setForm({

      ...form,

      [e.target.name]:e.target.value

    });

  };




  const handleSubmit=async(e)=>{

    e.preventDefault();


    try{

      setLoading(true);


      const response = await loginUser(form);



      localStorage.setItem(
        "token",
        response.access_token
      );



      login(
        response.access_token
      );



      navigate("/");


    }

    catch(error){


      alert(

        error.response?.data?.detail ||

        "Login Failed"

      );


    }

    finally{

      setLoading(false);

    }


  };



return (

<div
className="
min-h-screen
flex
items-center
justify-center
relative
overflow-hidden
bg-gradient-to-br
from-slate-950
via-blue-900
to-cyan-700
px-5
"
>


{/* Background Glow */}


<div
className="
absolute
top-20
left-20
w-72
h-72
bg-blue-400/30
rounded-full
blur-3xl
"
/>


<div
className="
absolute
bottom-10
right-10
w-80
h-80
bg-cyan-300/20
rounded-full
blur-3xl
"
/>





<motion.div

initial={{
opacity:0,
y:40
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:0.6
}}

className="
relative
w-full
max-w-md
"

>



<form

onSubmit={handleSubmit}

className="
bg-white/10
backdrop-blur-xl
border
border-white/20
shadow-2xl
rounded-[35px]
p-8
"

>



{/* Logo */}


<div
className="
flex
flex-col
items-center
mb-8
"
>


<div
className="
w-20
h-20
rounded-3xl
bg-gradient-to-br
from-blue-500
to-cyan-400
flex
items-center
justify-center
shadow-xl
"
>

<FaCar
className="text-white"
size={38}
/>


</div>



<h1
className="
text-3xl
font-black
text-white
mt-5
"
>

Traffic AI

</h1>


<p
className="
text-blue-100
text-center
mt-2
"
>

Smart Mobility Forecasting System

</p>


</div>





<h2
className="
text-2xl
font-bold
text-white
mb-6
text-center
"
>

Welcome Back

</h2>





{/* Email */}


<div
className="
relative
mb-5
"
>


<FaEnvelope

className="
absolute
left-4
top-4
text-blue-300
"

/>



<input

className="
w-full
pl-12
pr-4
py-3
rounded-2xl
bg-white/20
border
border-white/30
text-white
placeholder-blue-100
outline-none
focus:ring-2
focus:ring-cyan-300
"

type="email"

name="email"

placeholder="Email Address"

value={form.email}

onChange={handleChange}

required

/>


</div>






{/* Password */}


<div
className="
relative
mb-6
"
>


<FaLock

className="
absolute
left-4
top-4
text-blue-300
"

/>



<input


className="
w-full
pl-12
pr-4
py-3
rounded-2xl
bg-white/20
border
border-white/30
text-white
placeholder-blue-100
outline-none
focus:ring-2
focus:ring-cyan-300
"


type="password"

name="password"

placeholder="Password"

value={form.password}

onChange={handleChange}

required


/>


</div>







<button


className="
w-full
py-4
rounded-2xl
bg-gradient-to-r
from-blue-500
to-cyan-400
text-white
font-bold
text-lg
flex
items-center
justify-center
gap-3
hover:scale-105
transition
shadow-xl
"


>


{

loading ?

"Logging In..." :

<>

Login

<FaArrowRight/>

</>

}



</button>






<p
className="
text-center
text-blue-100
mt-6
"
>


Don't have an account?


<Link

to="/register"

className="
ml-2
text-white
font-bold
hover:text-cyan-300
"

>

Register

</Link>


</p>




</form>


</motion.div>



</div>

);


}