import EventEmitter from "./event-emitter";

const eventEmitter = new EventEmitter()

type Listener<T> = (data: T) => void

function subscribe<T>(eventName: string, eventListener: Listener<T>) {
  eventEmitter.on(eventName, eventListener)
}

function unsubscribe<T>(eventName: string, eventListener: Listener<T>) {
  eventEmitter.on(eventName, eventListener)
}

function setState<T>(event: string, value: T) {
  eventEmitter.emit(event, value)
}

export {
  setState,
  subscribe, 
  unsubscribe,
}