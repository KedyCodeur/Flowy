import React, { useRef, useEffect , useState} from "react";
import ValidationBox from '../ValidationBox'
import './Card.css'
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import Cardinfo from '../Cards/CardInfo'


function Card({card,setInfoWanted,setCardActiveId,setValidationTextCard,setAskForValidationCard,setCardDelete}){
    









    return(
        <>  
        

        <li className="card" onClick={() => {
            setInfoWanted(true);
            setCardActiveId(card.id);
        }}>
            
            <div className="cardInside">
                <span className="taskNameText">{card.taskName} <span className="cardDeleteButton" onClick={(e)=>{
                    e.stopPropagation();
                    setCardDelete(c => c = card.id)
                    setValidationTextCard(`supprimer la carte "${card.taskName}"`)
                    setAskForValidationCard(true)}
                    }>❌</span></span>
                {card?.date && <span className="textLittle">{card.date}</span>}
                {(card?.statue && card?.statue !== "space" ) && <span className="textLittle">{card.statue}</span>}
            </div>
        </li>
        </>
        
    );
}

export default Card;




