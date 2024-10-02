import FirstCounter from './FirstCounter'
import SecondCounter from './SecondCounter'
import './App.css'
import Store from './context/Store'
import useAppState from './hooks/useAppState'

function App() {
  const [showSecondCounter, setShowSecondCounter] = useAppState('showSecondCounter', false)
  return (
    <>
    <button onClick={() => setShowSecondCounter(v => !v)}>
      show second counter {showSecondCounter}
    </button>
      <FirstCounter />
      {showSecondCounter && (
        <SecondCounter />
      )}
      <p className="read-the-docs">
        Store:
      </p>
      <Store />
    </>
  )
}

export default App
