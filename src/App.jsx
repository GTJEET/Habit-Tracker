import { useState, useEffect } from "react";
import {
  Flame,
  Pill,
  CheckCircle2,
  Zap,
  XCircle,
  Trash2,
  Plus,
  Menu,
  X,
  Circle
} from "lucide-react";

export default function HabitTracker() {
  const [page, setPage] = useState("habits");
  const [menuOpen, setMenuOpen] = useState(false);

  const [habits, setHabits] = useState([]);
  const [dosage, setDosage] = useState([]);
  const [todos, setTodos] = useState([]);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    setHabits(JSON.parse(localStorage.getItem("habits")) || []);
    setDosage(JSON.parse(localStorage.getItem("dosage")) || []);
    setTodos(JSON.parse(localStorage.getItem("todos")) || []);
  }, []);

  useEffect(() => localStorage.setItem("habits", JSON.stringify(habits)), [habits]);
  useEffect(() => localStorage.setItem("dosage", JSON.stringify(dosage)), [dosage]);
  useEffect(() => localStorage.setItem("todos", JSON.stringify(todos)), [todos]);

  const updateStatus = (id, status) => {
    setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, status } : h)));
  };

  const toggleDosage = (id) => {
    setDosage((prev) => prev.map((d) => (d.id === id ? { ...d, taken: !d.taken } : d)));
  };

  const toggleTodo = (id) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const addHabit = () => {
    const name = prompt("Enter habit");
    if (!name) return;
    setHabits([...habits, { id: Date.now(), name, status: "none" }]);
  };

  const addMedication = () => {
    const name = prompt("Enter medication");
    if (!name) return;
    setDosage([...dosage, { id: Date.now(), name, taken: false }]);
  };

  const addTodo = () => {
    const name = prompt("Enter task");
    if (!name) return;
    setTodos([...todos, { id: Date.now(), name, done: false }]);
  };

  const removeHabit = (id) => setHabits(habits.filter((h) => h.id !== id));
  const removeMedication = (id) => setDosage(dosage.filter((d) => d.id !== id));
  const removeTodo = (id) => setTodos(todos.filter((t) => t.id !== id));

  return (
    <div style={styles.container}>

      {/* HEADER */}
      <div style={styles.header}>
        <div onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </div>
        <h3>Tracker</h3>
        <div style={{ color: "#f97316" }}>
          <Flame size={18} /> {streak}
        </div>
      </div>

      {/* MENU */}
      {menuOpen && (
        <div style={styles.menu}>
          <button onClick={() => setPage("habits")}>Habits</button>
          <button onClick={() => setPage("dosage")}>Medication</button>
          <button onClick={() => setPage("todo")}>To-Do</button>
        </div>
      )}

      {/* HABITS */}
      {page === "habits" && (
        <>
          {habits.map((h) => (
            <div key={h.id} style={styles.card}>
              <span>{h.name}</span>
              <div>
                <button style={{ ...styles.btn, background: "#22c55e" }} onClick={() => updateStatus(h.id, "done")}><CheckCircle2 size={16} /></button>
                <button style={{ ...styles.btn, background: "#f59e0b" }} onClick={() => updateStatus(h.id, "partial")}><Zap size={16} /></button>
                <button style={{ ...styles.btn, background: "#ef4444" }} onClick={() => updateStatus(h.id, "none")}><XCircle size={16} /></button>
                <button onClick={() => removeHabit(h.id)}><Trash2 size={16} /></button>
              </div>
            </div>
          ))}

          <button style={styles.addBtn} onClick={addHabit}><Plus size={16}/> Add Habit</button>
        </>
      )}

      {/* MEDICATION */}
      {page === "dosage" && (
        <>
          {dosage.map((d) => (
            <div key={d.id} style={styles.card}>
              <span><Pill size={14}/> {d.name}</span>
              <div>
                <button style={{ ...styles.btn, background: d.taken ? "#22c55e" : "#374151" }} onClick={() => toggleDosage(d.id)}>
                  {d.taken ? <CheckCircle2 size={16}/> : ""}
                </button>
                <button onClick={() => removeMedication(d.id)}><Trash2 size={16}/></button>
              </div>
            </div>
          ))}

          <button style={styles.addBtn} onClick={addMedication}><Plus size={16}/> Add Medication</button>
        </>
      )}

      {/* TODO PANEL */}
      {page === "todo" && (
        <>
          {todos.map((t) => (
            <div key={t.id} style={styles.todoCard}>
              <div onClick={() => toggleTodo(t.id)} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                {t.done ? <CheckCircle2 size={18}/> : <Circle size={18}/>}
                <span style={{ textDecoration: t.done ? "line-through" : "none" }}>{t.name}</span>
              </div>
              <Trash2 size={16} onClick={() => removeTodo(t.id)} />
            </div>
          ))}

          <button style={styles.addBtn} onClick={addTodo}><Plus size={16}/> Add Task</button>
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(#0f172a, #020617)",
    color: "white",
    padding: "15px",
    fontFamily: "sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px",
  },
  menu: {
    background: "#1f2937",
    padding: "10px",
    borderRadius: "10px",
    marginBottom: "10px",
    display: "flex",
    gap: "10px",
  },
  card: {
    background: "#1f2937",
    padding: "12px",
    borderRadius: "10px",
    marginBottom: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  todoCard: {
    background: "#111827",
    padding: "12px",
    borderRadius: "10px",
    marginBottom: "8px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  btn: {
    padding: "5px",
    borderRadius: "6px",
    marginRight: "5px",
    border: "none",
    cursor: "pointer",
  },
  addBtn: {
    marginTop: "10px",
    padding: "10px",
    width: "100%",
    background: "#22c55e",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};
