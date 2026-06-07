import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router';

import api from "../lib/axios.js";

import './AllPages.css'

import NavHeader from '../components/NavHeader.jsx'
import NavSidebar from '../components/NavSidebar.jsx'
import RateLimitedUi from '../components/RateLimitUi.jsx'
import RateLimitUi from '../components/RateLimitUi.jsx'

const ComplaintView = () => {
    const [isRatelimited, setRateLimited] = useState(false);
    const [isLoading, setLoading] = useState(true);
    const [complaints, setcomplaints] = useState([]);
        
    const navigate = useNavigate();


    return (
        <div className='page_bg'>
            {isRatelimited && <RateLimitUi />}
            <NavHeader/>
            <NavSidebar/>
            <div className='bg_logo'></div>
            <div className='page_content'>
                <div className='page_title'>
                    Complaints
                    <button onClick={(e) => navigate("/Complaint/Add")} disabled={!isLoading}>Add Complaints</button>
                </div>

                {isLoading &&<div className='page_loading'> Loading Complaints... </div>}

                {/* {(complaints.length > 0 && !isRatelimited && !isLoading) && ( 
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
                                {complaints.map((i, index) => (
                                    <tr key={index}>
                                        <td>{i._id}</td>
                                        <td>{i.title}</td>
                                        <td>{i.location}</td>
                                        <td>{i.reportedBy}</td>
                                        <td>{i.createdAt}</td>
                                        <td>{i.status}</td>
                                        <td><button className='btn_delete' onClick={(e) => handleDelete(e, i._id)}></button></td>
                                        <td>
                                            <Link to={`/Complaint/${i._id}`}>
                                            <button className='btn_edit'></button>
                                        </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table> 
                    </div>
                )} */}
            </div>
        </div>
  )
}

export default ComplaintView