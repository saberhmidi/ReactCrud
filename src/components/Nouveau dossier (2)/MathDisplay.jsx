// Fichier : src/components/MathDisplay.jsx
export default function MathDisplay() {
  const message = "React 19 est génial!";
  return (
    <div>
      <p>5 + 7 = {5 + 7}</p>
      <p>{message.toUpperCase()}</p>
      <p>{2 > 0 ? "Deux est plus grand que zéro" : "Ceci n'apparaitra jamais"}</p>
    </div>
  );
}
