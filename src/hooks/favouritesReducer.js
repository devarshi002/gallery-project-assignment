export const TOGGLE_FAVOURITE = 'TOGGLE_FAVOURITE'

export function favouritesReducer(state, action) {
  switch (action.type) {
    case TOGGLE_FAVOURITE: {
      const id = action.payload
      const nextState = state.includes(id)
        ? state.filter((favId) => favId !== id)
        : [...state, id]

      localStorage.setItem('favourites', JSON.stringify(nextState))
      return nextState
    }
    default:
      return state
  }
}