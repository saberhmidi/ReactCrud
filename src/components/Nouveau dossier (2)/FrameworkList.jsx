//src/components/FrameworkList.jsx
function FrameworkList() {
  const frameworks = [
    { id: 1, name: "React" },
    { id: 2, name: "Vue" },
    { id: 3, name: "Angular" }
  ];
 
  return (
    <ul>
      {frameworks.map((fw) => (
        <li key={fw.id}>{fw.name}
        {console.log(fw)};
        
        </li>
       
      ))}
    </ul>
  );
}
 
export default FrameworkList;
 
