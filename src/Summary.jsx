import WorkoutTracker from "./WorkoutTracker"

function Summary(setExercise, setDuration, setCalories){

    return(
        <div>
                <h2>Workout Summary</h2>
                <h3>Workout Details Below</h3>
                <p>You are {setExercise}. You were doing this exercise for {setDuration} minutes, which burns {setCalories} calories.
                    Long live and prosper human being.
                </p>

            </div>
    )
}

export default Summary