import React from 'react';
import { SCP } from './data';

function SCPinfo(props) {
    
    const {item} = props;

    const scpj = SCP.find(t => t.item === item);

    return(
        <div className="scp-div">
            <h2 className="scp-class">{scpj.object_class}</h2>
            <p className="scp-containment">{scpj.special_containment}</p>
            <img src={scpj.img} alt={scpj.item} className="scp-img"/>
            <p className="scp-description">{scpj.Description}</p>
        </div>
    )

}

export default SCPinfo;