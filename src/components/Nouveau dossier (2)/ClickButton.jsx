//src/components/ClickButton.jsx
function ClikButton({label, message}) {

    function onClick() {
        alert(message || "Bouton cliqué !");
    }

    return (
        <button onClick={onClick}>
            {label || "Cliquez-moi"}
        </button>
    );
}
export default ClikButton;