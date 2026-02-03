import { useEffect, useState } from 'react'
import './App.css'
import WorkoutTracker from './WorkoutTracker'
import Summary from './Summary'

function App() {
  return (
    <>
      <div>
        <h1 >Workout Tracker</h1>
      </div>
      <div>
        <WorkoutTracker></WorkoutTracker>
        
      </div>
    </>
  )
}

export default App
