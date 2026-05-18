import React, { useEffect, useState } from 'react'
import { Link } from 'react-router';

import api from "../lib/axios.js";

import NavHeader from '../components/NavHeader.jsx'
import NavSidebar from '../components/NavSidebar.jsx'
import RateLimitedUi from '../components/RateLimitUi.jsx'
import RateLimitUi from '../components/RateLimitUi.jsx'

const IncidentReportView = () => {
  const [isRatelimited, setRateLimited] = useState(false);
  const [isLoading, setLoading] = useState(true);
  const [incidentReports, setIncidentReports] = useState([]);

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
    <div>
      <NavHeader/>
      <NavSidebar/>

      {isRatelimited && <RateLimitUi />}

      <div>
        {isLoading &&<div> Loading Incident Reports... </div>}

        {incidentReports.length > 0 && !isRatelimited && ( 
          <div>
            <table>
              <thead>
                <tr>
                  <th width="100px">ID</th>
                  <th width="100px">Title</th>
                  <th>Location</th>
                  <th>Reported by</th>
                  <th>Reported at</th>
                  <th>Status</th>
                  <th width="100px">Delete</th>
                  <th width="100px">Update</th>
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
                    <td><button onClick={(e) => handleDelete(e, i._id)}>Delete</button></td>
                    <td>
                      <Link to={`/IncidentReport/${i._id}`}>
                       <button>Update</button>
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