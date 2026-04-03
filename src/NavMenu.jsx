import React from 'react';
import {Link} from 'react-router-dom';
import {SCP} from './data';
import './App.css'

function NavMenu() {
    return (
        <div ClassName='nav-wrapper'>
        <nav style={{
            backgroundColor: '#0f172a',
            height :"70px",
            display: "flex",
            alignItems: "center",
            padding: "0 30px"
        }}>
            <ul style={{
                display: "flex",
                gap: "30px",
                listStyle: "none",
                margin: 0,
                padding: 0
            }}>
                {SCP.map(scpj=>{
                    return (
                    <li key={scpj.item}>
                        <Link to={`/scpj/${scpj.item}`} className='nav-link' style={{
                            textDecoration: "none",
                            color: "#cbd5f5",
                            fontFamily: "Inter, system-ui, sans-serif",
                            fontSize: "16px",
                            padding: "8px 12px",
                            borderRadius: "6px"
                        }}>{scpj.item}</Link>
                    </li>);
                    })}
            </ul>
        </nav></div>
    )
};

export default NavMenu;