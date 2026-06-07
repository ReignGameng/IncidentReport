import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router';

import api from '../lib/axios';

import './AllPages.css'

const IncidentReportEdit = () => {
  const [isRatelimited, setRateLimited] = useState(false);
  const [isLoading, setLoading] = useState(true);

  const [isEdit, setEdit] = useState(false);

  const [incidentreport, setincidentreport] = useState([]);
  const [newincidentreport, setnewincidentreport] = useState([]);

  const {id} = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchIncidentReport = async() => {
      try {
        const res = await api.get(`/incidentreports/${id}`)
        setincidentreport(res.data);
        console.log("fetching complete");
      } catch (error) {
        console.log("Error in fetching incident report", error);
      } finally {
        setLoading(false);
      }
    }

    fetchIncidentReport();
  }, [id]);

  const handleDelete = async (e) => {
    e.preventDefault();

    if(!window.confirm(" Are you sure you want to delete this?")){
      return;
    }

    try {
      await api.delete(`/incidentreports/${id}`);
      console.log("incident deleted successfully");
      navigate("/IncidentReport");
    } catch (error) {
      console.log("Error deleting Incident Report", error);
    }
  }
  
  const handleEdit = async () => {
    if (!isEdit){
      setnewincidentreport(incidentreport);
      setEdit(true);
      return;
    }

    if (!incidentreport.title.trim() ||!incidentreport.location.trim() ||!incidentreport.category.trim() ||!incidentreport.reportedBy.trim()){
      console.log("fill it up!");
      return;
    }

    try {
      await api.put(`/incidentreports/${id}`, newincidentreport)
      setincidentreport(newincidentreport);
      console.log("Incident Report Updated successfully");
    } catch (error) {
      console.log("error updating incident report", error)
    } finally {
      setEdit(false);
    }
  };

  const handlerestart = () => {
    if (!isEdit){
      navigate("/IncidentReport")
      return;
    }
    setEdit(false);
    setnewincidentreport([]);
  }
  
  return (
    <div className='page_bg'>
      <div className='bg_logo'></div>

      <div className='form_header'>
        <Link className='plain' to={"/IncidentReport"}>{'< back'}</Link>
      </div>

      <div className='form_content'>
        <div>
          <h2>{isEdit ? "Edit Incident Report" : "View Incident Report"}</h2>
          <label>Title</label>
          <input 
            type='text'
            disabled={!isEdit}
            placeholder='enter title'
            value={newincidentreport.title || incidentreport.title || ""}
            onChange={(e) => setnewincidentreport({ ...newincidentreport, title: e.target.value})}
          />
          <br/>

          <label>Description</label>
          <input 
            type='text'
            disabled={!isEdit}
            placeholder='enter description'
            value={newincidentreport.description || incidentreport.description || ""}
            onChange={(e) => setnewincidentreport({ ...newincidentreport, description: e.target.value})}
          />
          <br/>

          <label>People Involved</label>
          <input 
            type='text'
            disabled={!isEdit}
            placeholder='enter people involved'
            value={newincidentreport.peopleInvolved || incidentreport.peopleInvolved || ""}
            onChange={(e) => setnewincidentreport({ ...newincidentreport, peopleInvolved: e.target.value})}
          />
          <br/>

          <label>Location</label>
          <input 
            type='text'
            disabled={!isEdit}
            placeholder='enter location'
            value={newincidentreport.location || incidentreport.location || ""}
            onChange={(e) => setnewincidentreport({ ...newincidentreport, location: e.target.value})}
          />
          <br/>

          <label>Category</label>
          <input 
            type='text'
            disabled={!isEdit}
            placeholder='enter category'
            value={newincidentreport.category || incidentreport.category || ""}
            onChange={(e) => setnewincidentreport({ ...newincidentreport, category: e.target.value})}
          />
          <br/>

          <label>Reported By</label>
          <input 
            type='text'
            disabled={!isEdit}
            placeholder='enter Reported By'
            value={newincidentreport.reportedBy || incidentreport.reportedBy || ""}
            onChange={(e) => setnewincidentreport({ ...newincidentreport, reportedBy: e.target.value})}
          />
          <br/> 

          <div className='form_button'>
            <button onClick={handleEdit}>
              {isEdit ? "save" : "edit"}
            </button>
            <button disabled={isEdit} onClick={handleDelete}>
              delete
            </button>
            <button onClick={handlerestart}>
              {isEdit ? "cancel" : "close"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default IncidentReportEdit