import { useState } from "react";
import {
  UploadCloud,
  FileText,
  CheckCircle,
  Database,
  Cpu,
  Activity
} from "lucide-react";
import { motion } from "framer-motion";
import { uploadDataset } from "../../services/uploadService";


export default function Upload(){

const [file,setFile]=useState(null);
const [preview,setPreview]=useState([]);
const [loading,setLoading]=useState(false);
const [message,setMessage]=useState("");



const handleFile=(e)=>{

const selected=e.target.files[0];

if(!selected) return;

setFile(selected);


const reader=new FileReader();


reader.onload=(event)=>{

const rows=event.target.result
.split("\n")
.slice(0,6)
.map(row=>row.split(","));


setPreview(rows);

};


reader.readAsText(selected);

};





const uploadFile=async()=>{


if(!file){

setMessage("Please select CSV file");

return;

}



const formData=new FormData();

formData.append("file",file);



try{


setLoading(true);


const response =
await uploadDataset(formData);


setMessage(
response?.message ||
"Dataset uploaded successfully"
);



}

catch(error){


setMessage(

error?.response?.data?.detail ||
"Upload failed"

);


}

finally{


setLoading(false);


}


};





return(


<div className="
min-h-screen
bg-gray-100
p-8
">


<div className="
max-w-7xl
mx-auto
">





{/* HEADER */}


<div className="
flex
justify-between
items-center
mb-10
">


<div>


<h1 className="
text-4xl
font-black
text-gray-900
">


🚦 Traffic Dataset Upload


</h1>



<p className="
text-gray-500
mt-2
text-lg
">


Dataset management and AI forecasting preparation


</p>



</div>



<div className="
bg-green-100
text-green-700
px-6
py-3
rounded-full
font-bold
">


● AI ONLINE


</div>


</div>







{/* STATUS CARDS */}


<div className="
grid
md:grid-cols-3
gap-6
mb-10
">


<div className="
bg-white
rounded-3xl
p-6
shadow-lg
border
">


<Database
className="text-blue-600"
size={35}
/>


<p className="
text-gray-500
mt-4
">


Dataset Storage


</p>


<h2 className="
text-2xl
font-bold
">


Ready


</h2>


</div>





<div className="
bg-white
rounded-3xl
p-6
shadow-lg
border
">


<Cpu
className="text-purple-600"
size={35}
/>



<p className="
text-gray-500
mt-4
">


AI Engine


</p>


<h2 className="
text-2xl
font-bold
">


Active


</h2>


</div>





<div className="
bg-white
rounded-3xl
p-6
shadow-lg
border
">


<Activity
className="text-green-600"
size={35}
/>



<p className="
text-gray-500
mt-4
">


Processing Mode


</p>


<h2 className="
text-2xl
font-bold
">


Forecast


</h2>


</div>



</div>








<div className="
grid
lg:grid-cols-3
gap-8
">







{/* PIPELINE */}



<motion.div

whileHover={{y:-5}}

className="
bg-white
rounded-3xl
shadow-xl
border
p-7
">


<h2 className="
text-2xl
font-bold
mb-6
">


AI Pipeline


</h2>



<div className="
space-y-5
">


{


[

"File Detection",

"Dataset Validation",

"Feature Extraction",

"AI Forecast Training"


].map((item,index)=>(


<div
key={index}
className="
flex
items-center
gap-4
">


<div className={`
w-9
h-9
rounded-full
flex
items-center
justify-center
font-bold
${

index<2

?

"bg-green-500 text-white"

:

"bg-gray-200"

}

`}>

{

index<2

?

"✓"

:

index+1

}


</div>



<p className="
font-medium
">


{item}


</p>



</div>


))


}


</div>


</motion.div>









{/* UPLOAD */}




<motion.div

whileHover={{y:-5}}

className="
bg-gradient-to-br
from-blue-600
to-indigo-600
rounded-3xl
p-8
text-white
shadow-xl
">


<h2 className="
text-2xl
font-bold
mb-6
">


Upload Traffic Dataset


</h2>



<label className="
h-60
border-2
border-dashed
border-white/50
rounded-3xl
flex
flex-col
items-center
justify-center
cursor-pointer
hover:bg-white/10
transition
">


<UploadCloud
size={60}
/>


<h3 className="
text-xl
font-bold
mt-4
">


Drop CSV File


</h3>


<p className="
text-blue-100
">


Traffic sensor dataset


</p>




<input

type="file"

accept=".csv"

hidden

onChange={handleFile}

/>



</label>





{

file &&


<div className="
mt-5
bg-white/20
p-4
rounded-xl
flex
gap-3
items-center
">


<FileText/>

<span>

{file.name}

</span>


</div>


}




<button

onClick={uploadFile}

disabled={loading}

className="
mt-6
w-full
bg-white
text-blue-700
py-3
rounded-xl
font-bold
"


>


{


loading

?

"Uploading..."

:

"Upload Dataset"


}


</button>




{

message &&


<div className="
mt-5
bg-green-500/20
border
border-green-300
p-4
rounded-xl
flex
gap-3
items-center
">


<CheckCircle/>


{message}


</div>


}


</motion.div>









{/* HEALTH */}



<motion.div

whileHover={{y:-5}}

className="
bg-white
rounded-3xl
shadow-xl
border
p-7
">


<h2 className="
text-2xl
font-bold
mb-6
">


Dataset Health


</h2>




<div className="
space-y-5
">



<div>

<p className="
text-gray-500
">

Rows


</p>


<h2 className="
text-3xl
font-bold
">


5000+


</h2>


</div>





<div>

<p className="
text-gray-500
">

Missing Values


</p>


<h2 className="
text-3xl
font-bold
text-green-600
">


0%


</h2>


</div>





<div>

<p className="
text-gray-500
">

Format


</p>


<h2 className="
text-3xl
font-bold
">


CSV


</h2>


</div>



</div>


</motion.div>





</div>









{/* PREVIEW */}



<div className="
mt-10
bg-white
rounded-3xl
shadow-xl
border
p-8
">


<h2 className="
text-2xl
font-bold
mb-5
">


Dataset Preview


</h2>



<div className="
overflow-auto
">


<table className="
w-full
border-collapse
">


<tbody>


{

preview.map((row,index)=>(


<tr
key={index}
className="
border-b
">


{


row.map((cell,i)=>(


<td

key={i}

className="
p-3
border-r
text-gray-700
">


{cell}


</td>


))


}


</tr>


))


}



</tbody>


</table>



</div>



</div>







</div>


</div>


);


}