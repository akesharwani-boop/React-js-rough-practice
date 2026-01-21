import { useState } from "react";

function UserForm(){
const[form,setForm]=useState({
    name:"",
    email:""
})

const handleChange =(e)=>{
    const {name,value} = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
};

const handleSubmit=(e)=>{
    e.preventDefault();
   if (!form.name || !form.email) {
  alert("Please fill all fields");
  return;
}

console.log(form);
alert(`Name : ${form.name} Email : ${form.email}`);


}
return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-4">
      User Form 
      </h1>
  <form onSubmit={handleSubmit} className="space-y-4">
      <input
      className="w-full border p-2 rounded"
      type='text'
      name='name'
      placeholder='Enter name'
      onChange={handleChange}
      value={form.name}
     />

    <input
      className="w-full border p-2 rounded"
      type='email'
      name='email'
      placeholder='Enter email'
      onChange={handleChange}
      value={form.email}
     />

     <button  type="submit"    className="px-4 py-2 bg-blue-600 text-white rounded">
      Submit
     </button>
  </form>
    </div>
)
}
export default UserForm;