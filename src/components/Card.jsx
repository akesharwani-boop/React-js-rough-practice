function Card({title,description}){
return(
    <div  className="border rounded-lg p-4 shadow-md w-64">
     <h1  className="text-xl font-bold text-blue-700">{title}</h1>
    <p className="text-gray-600 mt-2">{description}</p>
    </div>
    
)
}

 export default Card;