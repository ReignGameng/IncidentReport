import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router';

import api from "../lib/axios.js";

const IncidentReportAdd = () => {
  const [isRatelimited, setRateLimited] = useState(false);
  const [isLoading, setLoading] = useState(false);

  const navigate = useNavigate();
  
  const [title, settitle] = useState("");
  const [description, setdescription] = useState("");
  const [peopleInvolved, setpeopleInvolved] = useState("");
  const [location, setlocation] = useState("");
  const [category, setcategory] = useState("");
  const [status, setstatus] = useState("pending");
  const [reportedBy, setreportedBy] = useState("");
  

  const handleSumbmit = async (e) => {
    e.preventDefault();

    if (!title.trim() ||!location.trim() ||!category.trim() ||!reportedBy.trim()){
      console.log("fill it up!");
      return;
    }

    setLoading(true);
    try {
      await api.post("/incidentreports", {
        title,
        description,
        location,
        category,
        status,
        reportedBy,
      });

      console.log("Incident Report created successfuly");
      navigate("/IncidentReport");
    } catch (error) {
      if (error.response.status === 429){
          setRateLimited(true);
          console.log("too fast", error);
        }else{
          console.log("error creating Incident Reports", error);
        }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div>
        <Link to={"/IncidentReport"}>back to incident report view</Link>
      </div>
      <div>
        <h2>add incident report</h2>
        <form onSubmit={handleSumbmit}>
          <label>Title</label>
          <input 
            type='text'
            placeholder='enter title'
            value={title}
            onChange={(e) => settitle(e.target.value)}
          />
          <label>Description</label>
          <input 
            type='text'
            placeholder='enter description'
            value={description}
            onChange={(e) => setdescription(e.target.value)}
          />
          <label>People Involved</label>
          <input 
            type='text'
            placeholder='enter people involved'
            value={peopleInvolved}
            onChange={(e) => setpeopleInvolved(e.target.value)}
          />
          <label>Location</label>
          <input 
            type='text'
            placeholder='enter location'
            value={location}
            onChange={(e) => setlocation(e.target.value)}
          />
          <label>Category</label>
          <input 
            type='text'
            placeholder='enter category'
            value={category}
            onChange={(e) => setcategory(e.target.value)}
          />
          <label>Reported By</label>
          <input 
            type='text'
            placeholder='enter Reported By'
            value={reportedBy}
            onChange={(e) => setreportedBy(e.target.value)}
          />
          
          <button type='submit' disabled={isLoading}>
            {isLoading ? "fill up!" : "Add"}
          </button>

        </form>
      </div>
    </div>
  )
}

export default IncidentReportAdd