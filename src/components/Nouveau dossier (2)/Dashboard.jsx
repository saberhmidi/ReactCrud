// Fichier : src/components/Dashboard.jsx
import TextChanger from "./TextChanger.jsx";
import ImageSwitcher from "./ImageSwitcher.jsx";
import Counter from "./Counter.jsx";
import Timer from "./Timer.jsx";
import ProductCard from "./ProductCard.jsx";
import RotatingText from "./RotatingText.jsx";

export default function Dashboard() {
  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "auto", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#333" }}>Mini Dashboard React 19</h1>

      <section style={{ marginBottom: "30px", padding: "15px", border: "1px solid #ccc", borderRadius: "8px" }}>
        <h2>1. Changer le texte</h2>
        <TextChanger />
      </section>

      <section style={{ marginBottom: "30px", padding: "15px", border: "1px solid #ccc", borderRadius: "8px" }}>
        <h2>2. Changer l'image</h2>
        <ImageSwitcher />
      </section>

      <section style={{ marginBottom: "30px", padding: "15px", border: "1px solid #ccc", borderRadius: "8px" }}>
        <h2>3. Compteur</h2>
        <Counter />
      </section>

      <section style={{ marginBottom: "30px", padding: "15px", border: "1px solid #ccc", borderRadius: "8px" }}>
        <h2>4. Timer</h2>
        <Timer />
      </section>

      <section style={{ marginBottom: "30px", padding: "15px", border: "1px solid #ccc", borderRadius: "8px" }}>
        <h2>5. Product Card</h2>
        <ProductCard name="React Livre" price={30} />
      </section>

      <section style={{ marginBottom: "30px", padding: "15px", border: "1px solid #ccc", borderRadius: "8px" }}>
        <h2>6. Texte rotatif</h2>
        <RotatingText />
      </section>
    </div>
  );
}

