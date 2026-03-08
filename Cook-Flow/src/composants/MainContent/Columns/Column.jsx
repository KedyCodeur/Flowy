import React, { useRef, useEffect , useState} from "react";

import './Columns.css'
function Columns({columnColor,navHeight,setSuccesMsg,setErreurMsg,title}){

    const [isClicked,setIsClicked] = useState(false)

    return(
        <>
                <div className="columnContainer" style={{backgroundColor:columnColor}}>
                    <div className="columnTitle"> 
                        { isClicked && <ul className="columnOptionsContainer">
                                <li  >Liste des actions <span className="columnDel" onClick={()=>setIsClicked(false)}  >❌</span></li>
                                <li ><span className="optionColumnsText">Supprimer</span></li>
                                <li ><span className="optionColumnsText">Renommer</span></li>
                        </ul>}{title} <span className="columnOptionsButton" onClick={()=>setIsClicked(true)} >...</span></div>
                </div>        
        </>
        
    );
}

export default Columns;




