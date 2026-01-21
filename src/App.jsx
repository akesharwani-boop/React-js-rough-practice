// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import Button from "./components/Button";
import { useState } from 'react';
import Card from './components/Card'
import Modal from "./components/Modal";
import UserForm from "./components/UserForm";
import './App.css'

function App() {
  // const [count, setCount] = useState(0)
  const [isModalopen,setIsModalOpen]=useState(false)
const name="Aditi"
const isLoggedIn=true
const users=[
  {id :1, name:'Aanya',role :'full stack developer'},
  {id :2, name:'Rahul' ,role:'backend developer'},
  {id :3, name:'Ashish',role:'frontend developer'},
]
const[count,setCount]=useState(0);
const handleIncrement=()=>{
  setCount(count+1)
}
  return (
    <>
     <h1 className="text-6xl font-bold text-blue-800 ">
     Hello {name}
    </h1>
    {isLoggedIn && <p>Welcome Back !</p>}
  <div className='text-rose-600  text-5xl'>
     {users.map(user=>(
     <p key={user.id}>{user.name}</p> 
    ))}
  </div>
    <h1 className="text-5xl text-green-700">Count : {count}</h1>
     <div>
      <Button 
      text="Increment"
      onClick={handleIncrement}
      disabled= {count>=30}/>
     </div>

     <h1 className="text-5xl font-bold  text-center mb-6">User Cards</h1>
     <div className="flex gap-6 justify-center">
     {users.map(user=>(
      <Card
      key={user.id}
      title={user.name}
      description={user.role}
      />
     ))}
     </div>
     <h1 className="text-5xl  font-bold  mb-6">Modal Example</h1>
     <button onClick={()=>setIsModalOpen(true)}
       className="px-4 py-2 bg-blue-600 text-white rounded">open Modal</button>
       <Modal
        isOpen={isModalopen}
       onClose={() => setIsModalOpen(false)}
       />
       <UserForm/>
    </>
  )
}

export default App
