// import App from "./App.js";
import reportWebVitals from "./reportWebVitals.js";   
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
import Home from "./components/Home.js";
import About from "./components/About.js";
import Contact from "./components/Contact.js";
import Login from "./components/Login.js";
import Header from "./components/Header.js";
import Footer from "./components/Footer.js";
import Signup from "./components/Signup.js";
import Layout from "./components/Layout.js";
import Dashboard from "./components/Dashboard.js";
import Institute from "./components/Institute.js";
import Department from "./components/Department.js";
import Event from "./components/Event.js";
import EventDetails from "./components/EventDetails.js";
import Group from "./components/Group.js";
import Participant from "./components/Participant.js";
import Winners from "./components/Winners.js";

function App() {
  return (
   <>
   
    <BrowserRouter>
     <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/Signup" element={<Signup/>} />
        <Route path="/" element={<Layout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="institute" element={<Institute />} />
          <Route path="department" element={<Department/>} />
          <Route path="event" element={<Event/>} />
          <Route path="eventdetail" element={<EventDetails/>} />
          <Route path="group" element={<Group/>} />
          <Route path="participants" element={<Participant/>} />
          <Route path="winners" element={<Winners/>} />
        </Route>
      </Routes>
      <Footer/>
    </BrowserRouter>
</>
  );
}

export default App;
