import React, { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [priority, setPriority] = useState("Low");
  const [list, setList] = useState([]);

  const addTask = () => {
    if (task.trim() !== "") {
      setList([...list, { text: task, completed: false, date, priority }]);
      setTask("");
      setDate("");
      setPriority("Low");
    }
  };

  const deleteTask = (index) => {
    setList(list.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    const newList = [...list];
    newList[index].completed = !newList[index].completed;
    setList(newList);
  };

  const editTask = (index) => {
    const newText = prompt("Edit task:", list[index].text);
    if (newText) {
      const newList = [...list];
      newList[index].text = newText;
      setList(newList);
    }
  };

  const getPriorityColor = (p) => {
    if (p === "High") return "#ff4d6d";
    if (p === "Medium") return "#ffb703";
    return "#06d6a0";
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}> To-Do Manager</div>

      <div style={styles.card}>
        <div style={styles.inputBox}>
          <input
            style={styles.input}
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder=" Enter task..."
          />

          <input
            type="date"
            style={styles.input}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <select
            style={styles.input}
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <button style={styles.addBtn} onClick={addTask}>
            ➕ Add Task
          </button>
        </div>

        <ul style={styles.list}>
          {list.map((item, index) => (
            <li
              key={index}
              style={{
                ...styles.listItem,
                borderLeft: `6px solid ${getPriorityColor(item.priority)}`,
              }}
            >
              <div>
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleComplete(index)}
                />

                <span
                  style={{
                    marginLeft: "10px",
                    textDecoration: item.completed ? "line-through" : "none",
                    color: item.completed ? "#aaa" : "#222",
                  }}
                >
                  {item.text}
                </span>

                <div style={styles.meta}>
                  📅 {item.date || "No date"} | 
                  <span style={{ color: getPriorityColor(item.priority) }}>
                    ⚡ {item.priority}
                  </span>
                </div>
              </div>

              <div>
                <button style={styles.editBtn} onClick={() => editTask(index)}>
                  ✏️
                </button>
                <button style={styles.deleteBtn} onClick={() => deleteTask(index)}>
                  ❌
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <style>
        {`
          li:hover {
            transform: scale(1.03);
            transition: 0.3s;
          }
        `}
      </style>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(120deg, #f178c5e2, #fad0c4, #fad0c4)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  header: {
    width: "100%",
    padding: "20px",
    textAlign: "center",
    fontSize: "24px",
    fontWeight: "bold",
    color: "#fff",
    background: "linear-gradient(90deg, #e780c1, #764ba2)",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
  },
  card: {
    marginTop: "30px",
    backdropFilter: "blur(10px)",
    background: "rgba(255,255,255,0.8)",
    padding: "25px",
    borderRadius: "15px",
    width: "420px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },
  inputBox: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  input: {
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #ddd",
  },
  addBtn: {
    padding: "10px",
    background: "linear-gradient(90deg, #00c6ff, #0072ff)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
    marginTop: "20px",
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    background: "#fff",
    padding: "12px",
    marginBottom: "10px",
    borderRadius: "10px",
    boxShadow: "0 5px 10px rgba(0,0,0,0.1)",
  },
  meta: {
    fontSize: "12px",
    marginLeft: "25px",
    color: "#555",
  },
  editBtn: {
    marginRight: "5px",
    background: "#ffb703",
    border: "none",
    color: "#fff",
    padding: "5px 8px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  deleteBtn: {
    background: "#f1f8a6",
    border: "none",
    color: "#fff",
    padding: "5px 8px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default App;