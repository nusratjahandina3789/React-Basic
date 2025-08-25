import './Studentinfo.css'
export default function Studentinfo(props) {
    const {id, name, age, phone} = props.details
  return (
    <div className="detailsStudent">
      <h1>Student ID: {id}</h1>
      <h1>Student Name: {name}</h1>
      <h1>Student Age: {age}</h1>
      <h1>Student Phone: {phone}</h1>
    </div>
  )
}