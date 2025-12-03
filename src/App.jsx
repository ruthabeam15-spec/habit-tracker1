import { useState, useEffect } from 'react'
import './App.css'
import HabitItem from './HabitItem'

function App() {
  // 1) Load habits from localStorage the first time the component runs
  const [habits, setHabits] = useState(() => {
    try {
      const saved = localStorage.getItem("habits")
      return saved ? JSON.parse(saved) : []
    } catch (e) {
      console.error("Failed to load habits from localStorage", e)
      return []
    }
  })

  // 2) Store what the user types in the input
  const [inputValue, setInputValue] = useState("")

  // 3) Whenever habits changes, save them to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("habits", JSON.stringify(habits))
    } catch (e) {
      console.error("Failed to save habits to localStorage", e)
    }
  }, [habits])

  function addHabit() {
    if (inputValue.trim() === "") return

    const newHabit = {
      id: Date.now(),
      name: inputValue,
      completed: false
    }

    setHabits([...habits, newHabit])
    setInputValue("")
  }

  //  Toggle habit completed
  function toggleHabit(id) {
    const updatedHabits = habits.map(habit => {
      if (habit.id === id) {
        return { ...habit, completed: !habit.completed }
      }
      return habit
    })

    setHabits(updatedHabits)
  }

  // Delete habit 
  function deleteHabit(id) {
    const updatedHabits = habits.filter(habit => habit.id !== id)
    setHabits(updatedHabits)
  }

  return (
    <div>
      <h1>Habit Tracker</h1>

      {/* Input + Button */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter a habit..."
        />
        <button onClick={addHabit}>Add Habit</button>
      </div>

      {/* Habit list */}
      {habits.map(habit => (
        <HabitItem
          key={habit.id}
          name={habit.name}
          completed={habit.completed}
          onToggle={() => toggleHabit(habit.id)}
          onDelete={() => deleteHabit(habit.id)}   //  added delete
        />
      ))}
    </div>
  )
}

export default App



