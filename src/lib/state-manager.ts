/* eslint-disable @typescript-eslint/no-explicit-any */
import appState from "../state/app";

type Listener<T> = (data: T) => void

const events: Record<string, Listener<any>[]> = {}

const subscribe = <T>(event: string, listener: Listener<T>) => {
  if (!events[event]) {
    events[event] = [];
  }
  events[event].push(listener);
}

const unsubscribe = <T>(event: string, listenerToRemove: Listener<T>) =>  {
  if (!events[event]) {
    return;
  }

  events[event] = events[event].filter(listener => listener !== listenerToRemove);
}

const setState = <T>(event: string, data: T) => {
  if (events[event]) {
    events[event].forEach(listener => listener(data));
    appState.set(event, data)
  }
}

const getState = (event: string) => {
  return appState.state[event]
}

export {
  getState,
  setState,
  subscribe, 
  unsubscribe,
}