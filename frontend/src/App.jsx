import { useState } from 'react'
import axios from 'axios'

function App() {

  const [formData, setFormData] = useState({
    hcp_name: '',
    interaction_type: '',
    discussion: '',
    sentiment: '',
    follow_up: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const submitData = async () => {

    try {

      const response = await axios.post(
        'http://127.0.0.1:8000/log',
        formData
      )

      alert("Interaction Logged Successfully")

      console.log(response.data)

    } catch (error) {

      console.log(error)

      alert("Backend not running")
    }
  }

  return (

    <div style={{
      padding: "30px",
      display: "flex",
      flexDirection: "column",
      width: "300px",
      gap: "10px"
    }}>

      <h1>Log HCP Interaction</h1>

      <input
        name="hcp_name"
        placeholder="HCP Name"
        onChange={handleChange}
      />

      <input
        name="interaction_type"
        placeholder="Interaction Type"
        onChange={handleChange}
      />

      <textarea
        name="discussion"
        placeholder="Discussion"
        onChange={handleChange}
      />

      <input
        name="sentiment"
        placeholder="Sentiment"
        onChange={handleChange}
      />

      <input
        name="follow_up"
        placeholder="Follow Up"
        onChange={handleChange}
      />

      <button onClick={submitData}>
        Log Interaction
      </button>

    </div>
  )
}

export default App