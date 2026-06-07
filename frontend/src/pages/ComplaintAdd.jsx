import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router';

import api from "../lib/axios.js";

import './AllPages.css'

const ComplaintAdd = () => {
    const [isRatelimited, setRateLimited] = useState(false);
    const [isLoading, setLoading] = useState(true);

    const navigate = useNavigate();

    const [title, settitle] = useState("");

    const handleClear = (e) =>{
    e.preventDefault();
    alert("form cleared");
    setLoading(true);
    settitle("");
  }

  const handleSumbmit = async (e) => {
    e.preventDefault();

    if (!title.trim() ||!location.trim() ||!category.trim() ||!reportedBy.trim()){
      console.log("fill it up!");
      alert("fill it up!!");
      return;
    }
    try {
      await api.post("/complaints", {
        title,
        description,
        location,
        category,
        status,
        reportedBy,
      });

      console.log("Incident Report created successfuly");
      navigate("/Complaint");
    } catch (error) {
      if (error.response.status === 429){
          setRateLimited(true);
          console.log("too fast", error);
        }else{
          console.log("error creating Complaint", error);
        }
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className='page_bg'>
          <div className='bg_logo'></div>
    
          <div className='form_header'>
            <Link className='plain' to={"/Complaint"}>{'< back'}</Link>
          </div>
    
          <div className='form_content'>
    
            <form onSubmit={handleSumbmit}>
              <h2>add complaint</h2>
              <label>Title</label>
              <input 
                type='text'
                placeholder='enter title'
                value={title}
                onChange={(e) => settitle(e.target.value)}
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

export default ComplaintAdd