import { useEffect, useState } from "react"
import { subscribe, unsubscribe, setState, getState } from "../lib/state-manager";

function useAppState<T>(stateName: string, initialValue: T) {
  const [localAppState, setLocalAppState] = useState<T>(getState(stateName) || initialValue)

  useEffect(() => {
    const handleStateChange = (newState: T) => {
      setLocalAppState(newState);
    };

    subscribe(stateName, handleStateChange)

    return () => {
      unsubscribe(stateName, handleStateChange);
    };
 })

  const updateState = (setStateCb: ((value: T) => T) | T) => {
    if (typeof setStateCb === 'function') {
      setState(stateName, (setStateCb as CallableFunction)(localAppState))
    } else {
      setState(stateName, setStateCb)
    }
  }

  return [localAppState, updateState] as [T, typeof updateState]
}

export default useAppState