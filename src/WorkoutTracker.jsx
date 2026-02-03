import { useState } from 'react'
import App from './App'
import Summary from './Summary'

function WorkoutTracker(){

    const [setExercise, useSetExercise] = useState("");
    const [setDuration, useSetDuration] = useState("");
    const [setCalories, useSetCalories] = useState(0);
    const [isShown, setIsShown] = useState(false)
    
    const view = () => {
        useSetExercise(setExercise);
        useSetDuration(setDuration);
        useSetCalories(setCalories);
        setIsShown(true);
    }

       const reset  = () => {
        useSetExercise('');
        useSetDuration('');
        useSetCalories(0);
        setIsShown(false);
    }

        const Summary = () => {
        if (isShown == true){
        return (
         <div>
                <h1>Workout Tracker</h1>
                <p></p>
            </div>

        )
    } }

    return(
      <div className="view-container">
      <div className="view">
        <div className="view-header">
          <h2>Workout Tracker</h2>
        </div>
        <div>
            <h2>Exercise Name</h2>
            <input type="text" 
            placeholder="e.g., Running, Cycling"
            onChange={(event) => useSetExercise(event.target.value)}/>
            <h2>Duration</h2>
              <input type="number" 
            placeholder="Enter duration in minute"
            onChange={(event) => useSetDuration(event.target.value)}/>
            <h2>Age</h2>
              <input type="number" 
            placeholder="Enter calories per minute"
            onChange={(event) => useSetCalories(event.target.value)}/>
              <button onClick={view} >View Details</button>
            <button onClick={reset}>Reset</button>

                 <div>          
                   <Summary exercise={setExercise} duration={setDuration} calories={setCalories} /></div>
               </div>
            </div>
        </div>
    )
}

export default WorkoutTracker