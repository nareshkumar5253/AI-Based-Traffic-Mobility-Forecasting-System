import { useEffect, useState } from "react";
import {
  FaLightbulb,
  FaRobot,
  FaRoute,
  FaClock,
  FaChartLine,
  FaBolt,
} from "react-icons/fa";

import { motion } from "framer-motion";

import {
  getRecommendations,
  generateRecommendations,
} from "../../services/dashboardService";


export default function Recommendations() {


const [recs,setRecs]=useState([]);

const [loading,setLoading]=useState(true);



useEffect(()=>{

load();

},[]);



async function load(){

setLoading(true);

try{

const data=await getRecommendations();

setRecs(data || []);

}

catch(err){

console.log(err);

}

finally{

setLoading(false);

}

}





async function onGenerate(){

setLoading(true);

try{

await generateRecommendations();

await load();

}

catch(err){

console.log(err);

}

finally{

setLoading(false);

}

}





return (

<div className="
min-h-screen
bg-gradient-to-br
from-gray-100
via-slate-100
to-gray-200
p-6
space-y-10
">


{/* HERO */}


<motion.section

initial={{opacity:0,y:-30}}

animate={{opacity:1,y:0}}

className="
rounded-[40px]
overflow-hidden
shadow-2xl
bg-gradient-to-r
from-gray-900
via-gray-800
to-gray-600
p-10
text-white
"

>


<div className="
flex
flex-col
lg:flex-row
justify-between
gap-10
items-center
">


<div>


<div className="
flex
items-center
gap-4
">

<div className="
w-16
h-16
rounded-3xl
bg-white/20
flex
items-center
justify-center
">

<FaRobot size={32}/>

</div>


<h1 className="
text-5xl
font-black
">

AI Recommendations

</h1>


</div>



<p className="
mt-5
text-gray-300
text-lg
max-w-xl
">

AI powered traffic optimization suggestions
to reduce congestion and improve mobility.

</p>




<div className="
mt-6
inline-flex
bg-white/10
px-6
py-3
rounded-full
">

<span className="font-bold">

{recs.length}

</span>

<span className="ml-2 text-gray-300">

recommendations generated

</span>


</div>


</div>






<div className="
grid
gap-5
"
>


<div className="
bg-white/10
backdrop-blur-xl
rounded-3xl
p-6
border
border-white/20
">

<p className="text-gray-400">

AI Status

</p>

<h2 className="
text-3xl
font-bold
mt-2
">

ACTIVE

</h2>


</div>




<div className="
bg-white/10
backdrop-blur-xl
rounded-3xl
p-6
border
border-white/20
">


<p className="text-gray-400">

Optimization

</p>


<h2 className="
text-3xl
font-bold
mt-2
">

LIVE

</h2>


</div>


</div>



</div>


</motion.section>






{/* CONTROL */}


<div className="
bg-white
rounded-[35px]
shadow-xl
p-8
flex
flex-col
md:flex-row
justify-between
items-center
gap-5
">


<div>

<h2 className="
text-3xl
font-bold
text-gray-800
">

Route Optimization Engine

</h2>


<p className="
text-gray-500
mt-2
">

Generate intelligent traffic improvement plans.

</p>


</div>





<button

onClick={onGenerate}

className="
flex
items-center
gap-3
bg-gray-900
text-white
px-7
py-4
rounded-2xl
font-bold
hover:scale-105
transition
shadow-xl
"

>


<FaLightbulb/>

Generate AI Recommendations


</button>


</div>








{/* CARDS */}



<div className="
grid
xl:grid-cols-3
lg:grid-cols-2
gap-8
">


{

loading ?

(

<div className="text-gray-500">

Loading AI recommendations...

</div>

)

:

recs.length===0 ?

(

<div className="
bg-white
rounded-3xl
p-8
shadow-xl
">

No recommendations available.

</div>

)

:

recs.map((r,index)=>(


<motion.div

key={r.id || index}

whileHover={{
y:-10,
scale:1.02
}}

className="
bg-white
rounded-[35px]
shadow-xl
border
border-gray-200
p-7
relative
overflow-hidden
"

>


<div className="
absolute
right-5
top-5
w-12
h-12
rounded-full
bg-gray-900
text-white
flex
items-center
justify-center
font-bold
">

{index+1}

</div>





<div className="
flex
items-center
gap-4
mb-5
">


<div className="
w-14
h-14
rounded-2xl
bg-gray-900
text-white
flex
items-center
justify-center
">

<FaRoute size={25}/>

</div>



<div>


<p className="
text-sm
text-gray-400
">

Route

</p>


<h2 className="
text-xl
font-bold
">

{r.route_id || r.route}

</h2>


</div>


</div>







<div className="
bg-gray-100
rounded-2xl
p-5
">


<p className="
text-gray-700
leading-7
">

{r.recommendation}

</p>


</div>






<div className="
mt-5
space-y-3
">


<div className="
flex
items-center
gap-3
bg-green-50
rounded-xl
p-3
">

<FaClock className="text-green-600"/>

Saved Time:

<b>

{r.travel_time_saved ?? "-"}

</b>


</div>





<div className="
flex
items-center
gap-3
bg-blue-50
rounded-xl
p-3
">


<FaChartLine className="text-blue-600"/>


Congestion:

<b>

{r.congestion_level ?? "-"}

</b>


</div>





<div className="
flex
items-center
gap-3
bg-yellow-50
rounded-xl
p-3
">


<FaBolt className="text-yellow-600"/>


Delay:

<b>

{r.expected_delay ?? "-"}

</b>


</div>



</div>



<div className="
mt-6
inline-flex
bg-gray-900
text-white
px-4
py-2
rounded-full
text-sm
font-semibold
">

🤖 AI Generated

</div>




</motion.div>


))


}



</div>



</div>


);

}