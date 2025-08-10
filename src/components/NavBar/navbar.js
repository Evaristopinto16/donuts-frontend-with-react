import logo from "../../Assets/Logo.svg";
import React, { useState } from "react";
import {  } from "./menusNavBar";
import {BsCart2} from "react-icons/bs"
import "./navBar.css"

import {HiOutlineBars3} from "react-icons/hi2"
import Drawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";


export const NavBar = ()=>{

    const [openMenu, setOpenMenu] = useState(false)

    

    
    return <>

    <div className="NavBar">
        <div className="navBar-container">
            <div className="navBar-logo-container">
                  <img src={logo} alt="logo donuts"></img>
            </div>
            <div className="navbar-link-container">
                {menu.map((items)=>(
                   
                   items.id < 6 ? <a>{items.title}</a> : ""
                 
                ))}
                <a>
                    <BsCart2 className="navvar-card-icon"></BsCart2>
                </a>

                <button className="primary-button">
                    Resevar Agora
                </button>

            </div>
            <div className="nav-bar-menu-container">
               <HiOutlineBars3 onClick={()=> setOpenMenu(true) } className="nav-bar-menu"></HiOutlineBars3>

            </div>

            <Drawer open={openMenu} onClose={()=> setOpenMenu(false)} anchor="right">

                <Box sx={{width: 250}}
                    role="presentation"
                    onClick={()=> setOpenMenu(false)}
                    onKeyDown={()=> setOpenMenu(false)}

                >

                    <List>
                        {menu.map((items)=>(
                            <ListItem key={items.id} disablePadding>
                                <ListItemButton>
                                    <ListItemIcon>{items.icon}</ListItemIcon>
                                    <ListItemText>{items.title}</ListItemText>
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>


                </Box>
        

            </Drawer>
          
       

        </div>
        
    </div>
    </>

}