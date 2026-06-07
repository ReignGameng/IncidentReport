import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router';

import api from "../lib/axios.js";

import './AllPages.css'

const IncidentReportAdd = () => {
  const [isRatelimited, setRateLimited] = useState(false);
  const [isLoading, setLoading] = useState(true);

  const navigate = useNavigate();
  
  const [title, settitle] = useState("");
  const [description, setdescription] = useState("");
  const [peopleInvolved, setpeopleInvolved] = useState("");
  const [location, setlocation] = useState("");
  const [category, setcategory] = useState("");
  const [status, setstatus] = useState("pending");
  const [reportedBy, setreportedBy] = useState("");

  const handleClear = (e) =>{
    e.preventDefault();
    alert("form cleared");
    setLoading(true);
    settitle("");
    setdescription("");
    setpeopleInvolved("");
    setlocation("");
    setcategory("");
    setstatus("");
    setreportedBy("");
  }

  const handleSumbmit = async (e) => {
    e.preventDefault();

    if (!title.trim() ||!location.trim() ||!category.trim() ||!reportedBy.trim()){
      console.log("fill it up!");
      alert("fill it up!!");
      return;
    }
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
    <div className='page_bg'>
      <div className='bg_logo'></div>

      <div className='form_header'>
        <Link className='plain' to={"/IncidentReport"}>{'< back'}</Link>
      </div>

      <div className='form_content'>

        <form onSubmit={handleSumbmit}>
          <h2>add incident report</h2>
          <label>Title</label>
          <input 
            type='text'
            placeholder='enter title'
            value={title}
            onChange={(e) => settitle(e.target.value)}
          />
          <br/>

          <label>Description</label>
          <input 
            type='text'
            placeholder='enter description'
            value={description}
            onChange={(e) => setdescription(e.target.value)}
          />
          <br/>
          <label>People Involved</label>
          <input 
            type='text'
            placeholder='enter people involved'
            value={peopleInvolved}
            onChange={(e) => setpeopleInvolved(e.target.value)}
          />
          <br/>

          <label>Location</label>
          <input 
            type='text'
            placeholder='enter location'
            value={location}
            onChange={(e) => setlocation(e.target.value)}
          />
          <br/>

          <label>Category</label>
          <input 
            type='text'
            placeholder='enter category'
            value={category}
            onChange={(e) => setcategory(e.target.value)}
          />
          <br/>

          <label>Reported By</label>
          <input 
            type='text'
            placeholder='enter Reported By'
            value={reportedBy}
            onChange={(e) => setreportedBy(e.target.value)}
          />
          <br/>
          
          <div className='form_button'>
            <button type='button' onClick={handleClear}> Clear </button>
            <button type='submit' disabled={!isLoading}>
              {isLoading ? "Add" : "Adding..."}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default IncidentReportAdd