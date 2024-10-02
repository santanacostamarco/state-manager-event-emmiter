import useAppState from './hooks/useAppState'

function FirstCounter() {
  const [counter, setCounter] = useAppState('counter', 0)
  
  
  return (
    <div className="card">
      <button onClick={() => setCounter(v => v + 1)}>
        FirstCounter {counter}
      </button>
    </div>
  )
}

export default FirstCounter
