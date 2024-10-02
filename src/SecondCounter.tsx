import useAppState from './hooks/useAppState'

function SecondCounter() {
  const [counter, setCounter] = useAppState('counter', 0)
  
  return (
    <div className="card">
      <button onClick={() => setCounter(v => v - 1)}>
        SecondCounter {counter}
      </button>
    </div>
  )
}

export default SecondCounter
