/* eslint-disable @typescript-eslint/no-explicit-any */
class AppState {
  state: Record<string, any>

  constructor() {
    this.state = {}
  }

  set(stateName: string, value: any) {
    this.state = { 
      ...this.state, 
      [stateName]: value 
    };
  }

  get(stateName: string) {
    return this.state[stateName];
  }
}

const appState = new AppState();
export default appState;
