import { useCallback, useState , useEffect, useRef} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [num,setNum] = useState(false)
  const [char,setChar] = useState(false)
  const[password,setPassword] = useState("")

  //useRef Hook
  const passRef = useRef(null)

  const passwordGenerator =useCallback(()=>{
    let pass = ""
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

    if(num) str+="0123456789"
    if(char) str+="!@#$%^&*()+=-_{}[]`~"

    for(let i=0;i<length;i++){
      let char = Math.floor(Math.random() * str.length )
      pass+=str.charAt(char)
    }
    setPassword(pass)


  },[length,num,char,setPassword])


  const copyPasswordToClipboard  = useCallback(()=>{
    passRef.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect(() => {
  passwordGenerator();
}, [length, num, char, passwordGenerator]);


  return (
    <>
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
  <div className="w-180 bg-gray-800 p-6 rounded-xl">

    <div className="flex">
      <input
        type="text"
        value = {password}
        placeholder='password'
        ref = {passRef}
        readOnly
        className="flex-1 bg-gray-200 text-orange-500 text-2xl px-4 py-2 rounded-l-lg outline-none"
      />
      <button className="bg-blue-600 hover:bg-blue-700 text-white text-2xl px-6 rounded-r-lg"
      onClick = {copyPasswordToClipboard}
      >
        Copy
      </button>
    </div>

      <div className="flex items-center gap-4 mt-6 text-orange-500 text-2xl">

      <input
        type="range"
        onChange={(e) => setLength(Number(e.target.value))}
        value = {length}
        min="0"
        max="20"
        className="cursor-pointer"
      />

      <span>Length ({length})</span>

      <label className="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" 
          checked = {num}
           onChange={() => setNum((prev) => !prev)}
        />
        Numbers
      </label>

      <label className="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" 
          checked = {char}
          onChange={() => setChar((prev) => !prev)}
        />
        Characters
      </label>

    </div>

  </div>
</div>
    </>
  )
}

export default App
