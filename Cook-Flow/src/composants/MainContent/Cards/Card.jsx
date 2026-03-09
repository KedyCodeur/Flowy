import React, { useRef, useEffect , useState} from "react";
import ValidationBox from '../ValidationBox'
import './Card.css'
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import Cardinfo from '../Cards/CardInfo'


function Card({card,setInfoWanted,infoWanted}){
    

    
    return(
        <>  
            
            <li  className="card" key={card.id}  onClick={()=>{setInfoWanted(!infoWanted)}}>{card.taskName}</li>
        </>
        
    );
}

export default Card;




