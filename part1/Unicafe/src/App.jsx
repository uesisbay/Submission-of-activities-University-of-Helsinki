import { useState } from 'react'

const Button = ({onClick, text}) => {
  return <button onClick={onClick}>{text}</button>
}

const StatisticLine = (props) => {
  return(
    <>
    <tr>
      <td>
        {props.text} 
        </td>
        <td>
          {props.value}
        </td>
    </tr>
    </>
  )
}

const Statistics = ({good, neutral, bad}) =>{

  const total = good + neutral + bad
  const promedio = (good * 1 + neutral * 0 + bad * -1)/total
  const porcentajePositivo = (good / total) * 100

  if (total <= 0){
  return <p>No feedback given</p>
  }

  return(
      <table>
        <tbody>
            <StatisticLine text="good" value={good}/>
            <StatisticLine text="neutral" value={neutral}/>
            <StatisticLine text="bad" value={bad}/>
            <StatisticLine text="all" value={total}/> 
            <StatisticLine text="average" value={promedio}/>
            <StatisticLine text="positive" value={porcentajePositivo + "%" }/> 
        </tbody>
      </table>
  )
} 

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const voto = (setfuncion, valor) => () =>{
    setfuncion(valor)
  }

  

  return (
    <div>
      <h1>give feedback</h1>

      <Button onClick={voto(setGood, good + 1)} text="good"/>
      <Button onClick={voto(setNeutral, neutral + 1)} text="neutral"/>
      <Button onClick={voto (setBad, bad + 1)} text="bad"/>
      <h1>statistics</h1>
      <Statistics good = {good} bad={bad} neutral={neutral}/>
    </div>
  )
}

export default App