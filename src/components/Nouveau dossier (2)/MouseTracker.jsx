//src/components/MouseTracker.jsx
import { useState } from "react";

function MouseTracker() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function handleMove(e) {
    setPos({ x: e.clientX, y: e.clientY });
  }

  return (
    <div
      onMouseMove={handleMove}
      style={{ height: "300px", background: "#f2f2f2" }}
    >
      Position : X={pos.x} | Y={pos.y}
    </div>
  );
}
export default MouseTracker;