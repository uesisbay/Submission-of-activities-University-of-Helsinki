import { use, useState } from 'react'

const Button = ({onClick, Text}) => {
  return(
    <>
    <button onClick={onClick}>{Text}</button>
    </>
  )
}

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as you possibly can, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
    ]
    const [selected, setSelected] = useState(0)
    const [votes, setVotes] = useState(new Array(anecdotes.length).fill(0))

    const undir = (setFuncion) => () =>{
    const aleatorio = Math.floor(Math.random () * anecdotes.length);
    setFuncion(aleatorio)
  } 
  
  const votar = () =>{
    const copia = [...votes]
    copia[selected]+= 1
    setVotes(copia)
  }

    const maxVotes = Math.max(...votes)
    const mostVotedIndex = votes.indexOf(maxVotes)

  return (
    <div>
      {anecdotes[selected]}

      <p>{votes[selected]} votes</p>
      <Button onClick={votar} Text="vote"/>
      
      <Button onClick={undir(setSelected)}
      Text={"next anecdote"}/> 

      <section>
        <h1>Anecdote with most votes</h1>
        <p>{anecdotes[mostVotedIndex]} has {votes[mostVotedIndex]} votes</p>
      </section>
    </div>
  )
}

export default App
