//src/components/SafeList.jsx
function SafeList() {
    const students = [
        { id: 1, name: "Kamel" },
        { id: 2, name: "Sami" },
        { id: 5, name: "Eve" },
        { id: 6, name: "Lina" }
    ];
    return (
        students.length === 0 ?
            <p>No students available.</p>
            :
            <ul>
                {students.map((student) => (
                    <li key={student.id}>{student.name}</li>
                ))}
            </ul>
    );
}
export default SafeList;