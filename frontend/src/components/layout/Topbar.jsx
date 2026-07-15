import { useState } from "react";
import api from "../../services/api";

export default function ChangePasswordModal({

    open,
    onClose

}){

    const [form,setForm]=useState({

        current_password:"",

        new_password:"",

        confirm_password:""

    });

    if(!open) return null;

    const handleChange=(e)=>{

        setForm({

            ...form,

            [e.target.name]:e.target.value

        });

    };

    const handleSubmit=async()=>{

        try{

            await api.put(

                "/users/change-password",

                form

            );

            alert("Password Changed Successfully");

            onClose();

        }

        catch(err){

            alert(

                err.response?.data?.detail ||

                "Unable to change password"

            );

        }

    };

    return(

<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

<div className="bg-white rounded-2xl shadow-2xl w-[500px] p-8">

<h2 className="text-3xl font-bold mb-6">

Change Password

</h2>

<div className="space-y-5">

<input

type="password"

name="current_password"

placeholder="Current Password"

className="w-full border rounded-xl p-3"

onChange={handleChange}

/>

<input

type="password"

name="new_password"

placeholder="New Password"

className="w-full border rounded-xl p-3"

onChange={handleChange}

/>

<input

type="password"

name="confirm_password"

placeholder="Confirm Password"

className="w-full border rounded-xl p-3"

onChange={handleChange}

/>

</div>

<div className="flex justify-end gap-4 mt-8">

<button

onClick={onClose}

className="px-6 py-3 bg-gray-300 rounded-xl"

>

Cancel

</button>

<button

onClick={handleSubmit}

className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"

>

Change Password

</button>

</div>

</div>

</div>

    );

}