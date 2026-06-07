import React, { useState } from 'react'
 
import ArrowDown from '../assets/Icon_ArrowDown.png'

export default function NavSidebarItems ({item}){
  const [openSubMenu, setopenSubMenu] = useState(false);

    if(item.SubMenu){
        return (
            <div className={openSubMenu ? "sidebar_menu menu_open" : "sidebar_menu"}>
                <div className="sidebar_title">
                    <span>
                        { item.icon && <i className={item.icon}></i> }
                        {item.title}    
                    </span> 
                    <img src={ArrowDown} className="toggle_btn" onClick={() => setopenSubMenu(!openSubMenu)}></img>
                </div>
                <div className="sidebar_submenu plain">
                    { item.SubMenu.map((child, index) => <NavSidebarItems key={index} item={child} />) }
                </div>
            </div>
        )
    }else{
        return (
            <a href={item.path || "#"} className="sidebar_menu plain">
                { item.icon && <i className={item.icon}></i> }
                {item.title}
            </a>
        )
    }
}