// FirstApp/app/src/components/Counter.jsx
import { useState } from "react";
export default function Counter() {
    const [count, setCount] = useState(0);

   

    return (
        <div>
            <p>Compteur : {count}</p>
            <button onClick={()=>setCount((prev)=>prev+1)}>+</button>
            <button onClick={()=>setCount((prev)=>prev-1)}>-</button>
        </div>
    );
}