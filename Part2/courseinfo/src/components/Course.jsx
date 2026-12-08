const Part = ({part}) => {
  return(
    <>
       <p>{part.name} {part.exercises}</p>
    </>
  )

}

const  Content = ({recorrer}) => {
  return(
    <>
    {recorrer.map(part => <Part key={part.id} part={part}/>)}
    </>
  )

}

const Header = ({name}) => {
  return(
    <>
    <h1>{name}</h1>
    </>
  )
}

const Course = ({course}) => {
      const total = course.parts.reduce((acumlador, valor) => acumlador + valor.exercises , 0)


  return(
    <>
    <Header name ={course.name}/>
    <Content recorrer = {course.parts}/>
    <strong>total of {total} exercises</strong>

    </>
  )
}

export default Course