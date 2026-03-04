import Login from "./Login"
import About from "./About"
import Clock from "./Clock"
import {useState,useRef} from "react";
import Userinput from "./Userinput";
function App(){
  const [num,setNum]=useState(0);
  const [name,setName]=useState("sam");
  const [color,setColor]=useState("green");
  const inputRef=useRef(null)

  const updateInput =()=>{
    inputRef.current.value=1000;
    inputRef.current.focus();
    inputRef.current.style.color='red';
  }
  
  return (
    <div>
    <h1 style={{color:'green'}}>heelo wolrd</h1>
      <h1 style={{color:'red'}}>{num}</h1>
    <button onClick={()=>setNum(num+1)}>click me </button>
    <Login name="ishu"/>
    <About color="pink">
    <h1>hello everyone</h1>
    <h1 style={{color:"orange"}}>please give your detail</h1>
    </About>
    <br/><br/>
    <About color=" grey">
    <h1>hello everyone</h1>
    <h1 style={{color:"violet"}}>please give your detail</h1>
    </About>
    <br/><br/>
    <About>
    <h1>hello everyone</h1>
    <h1 style={{color:"blue"}}>please give your detail</h1>
    </About>
    <br/>
    <input type ="text" value={name} onChange={(event)=>setName(event.target.value)} placholder="enter your name"/>
    <h1 style={{color:"pink"}}>{name}</h1>
    <button onClick={()=>setName(" ")}>clear</button>
    <select onChange={(event)=>setColor(event.target.value)}>
      <option value={"red"}>red</option>
      <option value={"blue"}>blue</option>
      <option value={"green"}>green</option>
      <option value={"orange"}>orange</option>
    </select>
    <Clock color={color}/>

    <h1>forward ref</h1>
    <Userinput ref={inputRef}/>
    <button onClick={updateInput}>update input ref</button>

    <form action=""/>
    <input type="text" placeholder="enter your name"/>
    <br/><br/>
    <input type="password"placeholder="enter your password"/>
    <br/><br/>
    <button>submit</button>
    </div>

  )
}
export default App