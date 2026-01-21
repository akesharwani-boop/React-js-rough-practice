function Button({text,onClick}){// text is a prop data and Button is a dumb component
return( // there is no state and there is no logic 
    <button className="px-4 py-2 bg-blue-500 text-white rounded"
    onClick={onClick}
    >
    {text}
    </button>
)
}
export default Button