import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router';

import api from "../lib/axios.js";

import './AllPages.css'

import NavHeader from '../components/NavHeader.jsx'
import NavSidebar from '../components/NavSidebar.jsx'
import RateLimitedUi from '../components/RateLimitUi.jsx'
import RateLimitUi from '../components/RateLimitUi.jsx'

const IncidentReportView = () => {
  const [isRatelimited, setRateLimited] = useState(false);
  const [isLoading, setLoading] = useState(true);
  const [incidentReports, setIncidentReports] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchIncidentReports = async () => {
      try {
        const res = await api.get("/incidentreports");
        console.log(res.data);
        setIncidentReports(res.data);

        setRateLimited(false);
      } catch (error) {
        if (error.response?.status === 429){
          setRateLimited(true)
          console.log("too fast", error);
        }else{
          console.log("error fetching Incident Reports", error);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchIncidentReports();
  }, []);

  const handleDelete = async (e, id) => {
    e.preventDefault();

    if(!window.confirm(" Are you sure you want to delete this?")){
      return;
    }

    try {
      await api.delete(`/incidentreports/${id}`);
      console.log("incident deleted successfully");
      setIncidentReports((prev) => prev.filter((i) => i._id !== id))
    } catch (error) {
      console.log("Error deleting Incident Report", error);
    }
  }

  return (
    <div className='page_bg'>
      {isRatelimited && <RateLimitUi />}

      <NavHeader/>
      <NavSidebar/>
      <div className='bg_logo'></div>

      <div className='page_content'>
        <div className='page_title'>
          Incident Reports
          <button onClick={(e) => navigate("/IncidentReport/Add")} disabled={isLoading}>Add Incident</button>
        </div>
        
        
        {isLoading &&<div className='page_loading'> Loading Incident Reports... </div>}

        {(incidentReports.length > 0 && !isRatelimited && !isLoading) && ( 
          <div>
            <table>
              <thead>
                <tr>
                  <th width="200px">ID</th>
                  <th width="200px">Title</th>
                  <th>Location</th>
                  <th>Reported by</th>
                  <th>Reported at</th>
                  <th>Status</th>
                  <th width="70px">Delete</th>
                  <th width="70px">Update</th>
                </tr>
              </thead>
              <tbody>
                {incidentReports.map((i, index) => (
                  <tr key={index}>
                    <td>{i._id}</td>
                    <td>{i.title}</td>
                    <td>{i.location}</td>
                    <td>{i.reportedBy}</td>
                    <td>{i.createdAt}</td>
                    <td>{i.status}</td>
                    <td><button className='btn_delete' onClick={(e) => handleDelete(e, i._id)}></button></td>
                    <td>
                      <Link to={`/IncidentReport/${i._id}`}>
                       <button className='btn_edit'></button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table> 
          </div>
        )}
      </div>
    </div>
  )
}

export default IncidentReportView