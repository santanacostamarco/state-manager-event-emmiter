import { useEffect, useState } from "react"
import { subscribe, unsubscribe, setState } from "../lib/state-manager";
import appState from "../state/app";

function useAppState<T>(stateName: string, initialValue: T) {
  const [localAppState, setLocalAppState] = useState<T>(appState.get(stateName) || initialValue)

  useEffect(() => {
    const handleStateChange = (newState: T) => {
      appState.set(stateName, newState)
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