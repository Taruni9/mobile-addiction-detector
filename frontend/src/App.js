import React, { useState } from "react";
import axios from "axios";
import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";
import "./App.css";

import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function App() {
  const [form, setForm] = useState({
    screen_time: "",
    app_opens: "",
    social_media: "",
    gaming: "",
    sleep: "",
    notifications: "",
    battery: "",
    unlock: ""
  });

  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: Number(e.target.value) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:5000/predict", form);
      setResult(res.data.prediction);

      // Save to Firebase
      await addDoc(collection(db, "users"), {
        ...form,
        prediction: res.data.prediction,
        timestamp: new Date()
      });

    } catch (error) {
      console.error(error);
      alert("Error connecting to backend");
    }

    setLoading(false);
  };

  const getColor = () => {
    if (result === "High") return "#e74c3c";
    if (result === "Medium") return "#f39c12";
    if (result === "Low") return "#27ae60";
    return "#333";
  };

  const getSuggestion = () => {
    if (result === "High")
      return "⚠️ Reduce screen time and avoid excessive usage before sleep.";
    if (result === "Medium")
      return "🙂 Maintain balanced usage and take regular breaks.";
    if (result === "Low")
      return "✅ Great! Keep maintaining healthy mobile usage habits.";
    return "";
  };

  const chartData = {
    labels: [
      "Screen Time",
      "App Opens",
      "Social Media",
      "Gaming",
      "Sleep",
      "Notifications",
      "Battery",
      "Unlock"
    ],
    datasets: [
      {
        label: "User Data",
        data: [
          form.screen_time,
          form.app_opens,
          form.social_media,
          form.gaming,
          form.sleep,
          form.notifications,
          form.battery,
          form.unlock
        ]
      }
    ]
  };

  return (
    <div className="container">

      <h1>📱 Mobile Addiction Detector</h1>

      <div className="main">

        {/* LEFT: FORM */}
        <div className="card">
          <form onSubmit={handleSubmit}>

            <label>Screen Time (hours)</label>
<input type="number" name="screen_time" onChange={handleChange} required />

<label>App Opens (per day)</label>
<input type="number" name="app_opens" onChange={handleChange} required />

<label>Social Media (hours)</label>
<input type="number" name="social_media" onChange={handleChange} required />

<label>Gaming (hours)</label>
<input type="number" name="gaming" onChange={handleChange} required />

<label>Sleep (hours)</label>
<input type="number" name="sleep" onChange={handleChange} required />

<label>Notifications (per day)</label>
<input type="number" name="notifications" onChange={handleChange} required />

<label>Battery Usage (%)</label>
<input type="number" name="battery" onChange={handleChange} required />

<label>Unlock Count (per day)</label>
<input type="number" name="unlock" onChange={handleChange} required />

            <button type="submit">
              {loading ? "Predicting..." : "Predict"}
            </button>

          </form>
        </div>

        {/* RIGHT: RESULT + GRAPH */}
        <div className="right">

          {result && (
            <div className="result-box">
              <h2 style={{ color: getColor() }}>{result}</h2>
              <p>{getSuggestion()}</p>
            </div>
          )}

          {result && (
            <div className="chart">
              <Bar 
                data={chartData}
                options={{ maintainAspectRatio: false }}
              />
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default App;