import { useState } from 'react';

export default function TextChanger() {
  const [text, setText] = useState("Bonjour");

  const handleTextChange = () => {
    setText(text === "Bonjour" ? "Hola" : "Bonjour");
  };

  return (
    <>
      <u><h1>TextChanger :</h1></u>
      <p>{text}</p>
      <button onClick={handleTextChange}>Change Text</button>
    </>
  );
}
