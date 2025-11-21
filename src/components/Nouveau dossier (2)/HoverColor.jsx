//src/components/HoverColor.jsx
import { useState } from "react";

function HoverColor() {
  const [color, setColor] = useState("black");

  return (
    <h2
      style={{ color }}
      onMouseOver={() => setColor("red")}
      onMouseOut={() => setColor("black")}
    >
      Survole-moi 😎
    </h2>
  );
}

export default HoverColor;
