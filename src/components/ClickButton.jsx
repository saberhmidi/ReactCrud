//src/components/ClickButton.jsx

export default function ClickButton(props) {

function onClick() {
alert(props.message || "Bouton cliqué !");
}
return (
<button onClick={onClick}>
{props.label || "Cliquez-moi"}
</button>
)
}

