
class EventEmitter {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  events: Record<string, ((data: any) => void)[]>

  constructor() {
    this.events = {};
  }

  on<T = unknown>(event: string, listener: (data: T) => void) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(listener);
  }

  emit<T = unknown>(event:string, data:T) {
    if (this.events[event]) {
      this.events[event].forEach(listener => listener(data));
    }
  }

  off<T = unknown>(event:string, listenerToRemove:(data: T) => void) {
    if (!this.events[event]) return;

    this.events[event] = this.events[event].filter(listener => listener !== listenerToRemove);
  }
}

export default EventEmitter
