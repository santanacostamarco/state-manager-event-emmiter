
import useAppState from "../hooks/useAppState"

function Store() {
  const [counter] = useAppState('counter', 0)
  const [counter2] = useAppState('counter2', 0)
  

  return (
    <div>
      <p>
        first counter: {counter}
      </p>
      <p>
      second counter: {counter2}
      </p>
    </div>
  )
}

export default Store