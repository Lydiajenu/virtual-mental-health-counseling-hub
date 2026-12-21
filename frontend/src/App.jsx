import { useState } from "react";
import axios from "axios";
import "./App.css";

function Assessment() {
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState("");

  const questions = [
    "How often have you felt stressed recently?",
    "How often have you felt worried or anxious?",
    "How often have you had difficulty sleeping?",
    "How often have you felt low or sad?",
    "How often have you felt unable to concentrate?"
  ];

  const options = [
    "Never",
    "Sometimes",
    "Often",
    "Very Often"
  ];

  const handleChange = (questionIndex, value) => {
    setAnswers({
      ...answers,
      [questionIndex]: value
    });
  };

  const calculateResult = (e) => {
    e.preventDefault();

    let score = 0;

    Object.values(answers).forEach((answer) => {
      score += Number(answer);
    });

    if (score <= 5) {
      setResult(
        "Your current wellness level appears to be good."
      );
    } else if (score <= 10) {
      setResult(
        "You may be experiencing some stress. Consider taking time for self-care."
      );
    } else {
      setResult(
        "You may be experiencing higher levels of stress. Consider speaking with a counselor."
      );
    }
  };

  return (
    <div className = "container">
      <h2>Mental Wellness Assessment</h2>

      <p>
        Answer the following questions based on how you have
        been feeling recently.
      </p>

      <form onSubmit={calculateResult}>
        {questions.map((question, index) => (
  <div key={index} className="assessment-question">
            <h3>
              {index + 1}. {question}
            </h3>

            {options.map((option, optionIndex) => (
              <label key={optionIndex}>
                <input
                  type="radio"
                  name={`question-${index}`}
                  value={optionIndex}
                  onChange={(e) =>
                    handleChange(index, e.target.value)
                  }
                  required
                />
                {option}
                <br />
              </label>
            ))}

            <br />
          </div>
        ))}

        <button type="submit" className="primary-button">
  Check Result
</button>
      </form>

      {result && (
        <div>
          <h2>Assessment Result</h2>

          <p>{result}</p>

          <small>
            This assessment is for general wellness awareness only
            and is not a medical diagnosis.
          </small>
        </div>
      )}
    </div>
  );
}
function Counselors() {
  const [selectedCounselor, setSelectedCounselor] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");

  const counselors = [
    {
      name: "Dr. Anitha",
      specialization: "Stress and Anxiety Counseling",
      experience: "5 Years Experience"
    },
    {
      name: "Dr. Priya",
      specialization: "Student and Academic Counseling",
      experience: "4 Years Experience"
    },
    {
      name: "Dr. Rahul",
      specialization: "Emotional Wellness Counseling",
      experience: "6 Years Experience"
    }
  ];

  const bookAppointment = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/appointments",
        {
          counselor: selectedCounselor,
          date: date,
          time: time
        }
      );

      setMessage(response.data.message);

    } catch (error) {
      setMessage("Appointment booking failed");
    }
  };

  return (
    <div className = "container">
      <h2>Available Counselors</h2>
{counselors.map((counselor, index) => (
  <div key={index} className="card counselor-card">
     
          <h3>{counselor.name}</h3>

          <p>
            <strong>Specialization:</strong>{" "}
            {counselor.specialization}
          </p>

          <p>
            <strong>Experience:</strong>{" "}
            {counselor.experience}
          </p>

          <button
            onClick={() =>
              setSelectedCounselor(counselor.name)
            }
          >
            Select Counselor
          </button>

          <hr />
        </div>
      ))}

      {selectedCounselor && (
        <div>
          <h2>Book Appointment</h2>

          <p>
            Selected Counselor:{" "}
            <strong>{selectedCounselor}</strong>
          </p>

          <form onSubmit={bookAppointment}>
            <label>Select Date:</label>
            <br />

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            <br /><br />

            <label>Select Time:</label>
            <br />

            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />

            <br /><br />
<button type="submit" className="primary-button">
  Book Appointment
</button>
          </form>
        </div>
      )}

      {message && (
        <h3>{message}</h3>
      )}
    </div>
  );
}

function Login({ onLogin,onRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const loginUser = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/login",
        {
          email,
          password
        }
      );

      setMessage(response.data.message);

      if (response.data.message === "Login successful") {
        onLogin();
      }

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed"
      );
    }
  };

  return (
    <div className = "form-container">
      <h1>Virtual Mental Health & Counseling Support Hub</h1>

      <form onSubmit={loginUser}>

  <p>Don't have an account?</p>
<button
  type="button"
  className="primary-button"
  onClick={onRegister}
>
  Register
</button>
 

  <br /><br />

  <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit" className="primary-button">
    Login
</button>

      </form>

      <p>{message}</p>
    </div>
  );
}

function Register({ onBackToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const registerUser = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/register",
        {
          name,
          email,
          password
        }
      );

      setMessage(response.data.message);
      setName("");
      setEmail("");
      setPassword("");

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Registration failed"
      );
    }
  };

  return (
    <div className = "form-container">
      <h1>Virtual Mental Health & Counseling Support Hub</h1>

      <h2>Register</h2>
      

      <form onSubmit={registerUser}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit" className="primary-button">
    Register
</button>
      </form>

      <p>{message}</p>

      <button onClick={onBackToLogin}>
        Back to Login
      </button>
    </div>
  );
}

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
const [showRegister, setShowRegister] = useState(false);
const [page, setPage] = useState("home");

if (showRegister) {
  return (
    <Register
      onBackToLogin={() => setShowRegister(false)}
    />
  );
}
  const resources = [
  {
    title: "Stress Management",
    content:
      "Take short breaks, practice deep breathing, organize your tasks, and maintain a regular routine."
  },
  {
    title: "Sleep and Relaxation",
    content:
      "Maintain a regular sleep schedule, reduce screen time before sleeping, and create a calm sleeping environment."
  },
  {
    title: "Managing Study Stress",
    content:
      "Divide large tasks into smaller goals, prepare a study schedule, and take short breaks between study sessions."
  },
  {
    title: "Self-Care Tips",
    content:
      "Stay connected with supportive people, eat regularly, stay hydrated, and make time for activities you enjoy."
  },
  {
    title: "When to Seek Help",
    content:
      "If emotional difficulties are affecting your daily life, studies, sleep, or relationships, consider talking to a qualified mental-health professional."
  }
];
if (!loggedIn) {
  return (
    <Login
  onLogin={() => setLoggedIn(true)}
  onRegister={() => setShowRegister(true)}
/>
  );
}

return (
  <div>
    <div className="header">
      <h1>Virtual Mental Health & Counseling Support Hub</h1>
    </div>

      <nav className="navbar">
  <button onClick={() => setPage("home")}>Home</button>

  <button onClick={() => setPage("assessment")}>
    Assessment
  </button>

  <button onClick={() => setPage("counselors")}>
    Counselors
  </button>

  <button onClick={() => setPage("resources")}>
    Resources
  </button>

  <button onClick={() => setLoggedIn(false)}>
    Logout
  </button>
</nav>

      <hr />

      {page === "home" && (
        <div className ="container">
          <h2>Welcome</h2>

          <p>
            Welcome to the Virtual Mental Health & Counseling
            Support Hub.
          </p>

          <p>
            This platform provides simple wellness resources,
            self-assessment, and counselor appointment support for
            students.
          </p>

          <div className="card">
  <h2>Our Services</h2>

  <ul>
    <li>User Registration and Login</li>
    <li>Mental Wellness Assessment</li>
    <li>Counselor Appointment Booking</li>
    <li>Mental Health Resources</li>
  </ul>
</div>
        </div>
      )}

      {page === "assessment" && (
  <Assessment />
)}

      {page === "counselors" && (
  <Counselors />
)}
      {page === "resources" && (
  <div className= "container">
    <h2>Mental Health Resources</h2>

    <p>
      Explore these simple resources for general mental wellness
      and self-care.
    </p>

    {resources.map((resource, index) => (
  <div key={index} className="card resource-card">
        <h3>{resource.title}</h3>

        <p>{resource.content}</p>

      </div>
    ))}

    <p>
      <strong>Note:</strong> These resources are for general
      awareness and are not a substitute for professional medical
      advice.
    </p>
  </div>
)}
    </div>
  );
}

export default App;