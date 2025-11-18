import { createAppSlice } from "./createAppSlice"

// Define the initial state
interface AppState {
  isLoading: boolean
  error: string | null
}

const initialState: AppState = {
  isLoading: false,
  error: null,
}

// Create the app slice
export const appSlice = createAppSlice({
  name: "app",
  initialState,
  reducers: create => ({
    setLoading: create.reducer<boolean>((state, action) => {
      state.isLoading = action.payload
    }),
    setError: create.reducer<string | null>((state, action) => {
      state.error = action.payload
    }),
    resetAppState: create.reducer(() => initialState),
  }),
  // You can add async thunks here if needed
  // extraReducers: builder => {}
})

// Export actions and reducer
export const { setLoading, setError, resetAppState } = appSlice.actions
export default appSlice.reducer
