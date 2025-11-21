// src/components/TextChanger.jsx
import { useState } from "react";

export default function TextChanger() {
  const [text, setText] = useState("Bonjour !");

  const handleClick = () => setText("Salut React 19 !");

  return (
    <div>
      <p>{text}</p>
      <button onClick={handleClick}>Changer le texte</button>
    </div>
  );
}
