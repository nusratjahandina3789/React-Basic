import Studentinfo from './components/Studentinfo/Studentinfo'
function App() {
  const studentDetails = [
     {
      id: 1,
      name: "Dina",
      age: 20,
      phone: "01306409484"
      
     },
     {
      id: 2,
      name: "Santo",
      age: 24,
      phone: "01806409488"
      
     },
     {
      id: 3,
      name: "Samaika",
      age: 14,
      phone: "01306609484"
      
     },
     {
      id: 4,
      name: "Tamima",
      age: 13,
      phone: "01306409584"
      
     },
     {
      id: 5,
      name: "Samiul",
      age: 10,
      phone: "01306409484"
      
     }
  ]
  return (
    <>
    {
      studentDetails.map((item)=>(
        <Studentinfo details = {item}/>
      ))
    }
    
    </>
  )
}
export default App