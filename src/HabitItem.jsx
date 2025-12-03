import './HabitItem.css'

function HabitItem({ name, completed, onToggle, onDelete }) {
  return (
    <div className="habit-item">
      
      {/* Clicking the name toggles the habit */}
      <span
        className={completed ? "completed" : ""}
        onClick={onToggle}
      >
        {name}
      </span>

      {/* Delete button */}
      <button 
        onClick={onDelete} 
        className="delete-btn"
      >
        ✖
      </button>

    </div>
  )
}

export default HabitItem

