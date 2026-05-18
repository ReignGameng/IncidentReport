import React from 'react'
import { Link } from 'react-router'

const NavSidebar = () => {
  return (
    <div>
      <Link to={"/"}>Home</Link>
      <Link to={"/IncidentReport"}>Incident Report All</Link>
      <Link to={"/IncidentReport/Add"}>Incident Report Add</Link>
      <Link to={"/IncidentReport/:id"}>Incident Report edit</Link>
    </div>
  )
}

export default NavSidebar