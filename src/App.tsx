import FirstCounter from './FirstCounter'
import SecondCounter from './SecondCounter'
import './App.css'
import useAppState from './hooks/useAppState'

function App() {
  const [showSecondCounter, setShowSecondCounter] = useAppState('showSecondCounter', false)
  return (
    <>
    <div className="card">
      <button onClick={() => setShowSecondCounter(v => !v)}>
        show second counter {showSecondCounter}
      </button>
    </div>
      <FirstCounter />
      {showSecondCounter && (
        <SecondCounter />
      )}
    </>
  )
}

export default App
