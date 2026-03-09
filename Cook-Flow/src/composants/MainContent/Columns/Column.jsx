import React, { useRef, useEffect , useState} from "react";
import ValidationBox from '../ValidationBox'
import './Columns.css'
import '../Cards/Card.css'
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import Card from '../Cards/Card'
import Cardinfo from '../Cards/CardInfo'

function Columns({columnColor,setSuccesMsg,setErreurMsg,title,columnId,setUpdateColumns,updateColumns,cards}){
    
    const {attributes,listeners,setNodeRef,transform,transition, } = useSortable({ id:columnId});

    const style = {
            transform: CSS.Transform.toString(transform),
            transition,
        };

    const[askForValidation,setAskForValidation] = useState(false)
    const[columnDelete,setColumnDelete]=useState(null)
    const[triggerColumnDel,setTriggerColumnDel] = useState(false)
    const[validationText,setValidationText] = useState("")
    
    const[isInputVisible,setIsInputVisible]=useState(false)
    const [inputValue,setInputValue] = useState("")
        
    const jwt = !!localStorage.getItem("jwt") ?  localStorage.getItem("jwt"):sessionStorage.getItem("jwt")
    
    const [isClicked,setIsClicked] = useState(false)

    const [infoWanted,setInfoWanted]=useState(false)

    const [cardActiveId,setCardActiveId]=useState(null)


    function isCanBeColumn(e){
        const column = e.target.value
        const characters = [
         "½","£","!", "\"", "#", "$", "%", "&", "'", "(", ")", "*","+", "/",":", ";", "<", "=", ">", "?","@","[", "\\", "]", "^", "`","{", "|", "}", "~"];
        if(characters.some(char => column.includes(char)))return false;
        return true;
    }
    
    async function createCarte(columnId) {

        
        try {
            
            const demande = await fetch("http://localhost:1337/api/tasks/createUserCarte", {
                method: "POST", 
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${jwt}`
                },
                body: JSON.stringify({
                    data: {
                        Order: cards.length + 1,   
                        columnId: columnId  
                    }
                })
            });

            if (demande.ok) {
                const result = await demande.json();

                setUpdateColumns(!updateColumns); 
            } else {
                const errorData = await result.json();
                setErreurMsg("Hata: " + (errorData.error || "Kart oluşturulamadı."));
            }
        } catch (error) {
            console.error("İstek hatası:", error);
            setErreurMsg("Sunucuya bağlanılamadı.");
        }
    }

     useEffect(()=>{
        async function deleteColumnFunc(columnId) {
            
            try{
                const response = await fetch(`http://localhost:1337/api/columns/deleteUserColumn/${columnId}`, {
                    method: "DELETE",
                    headers: {
                        "Authorization": `Bearer ${jwt}`
                    }
                });

                if (response.ok) {
                    
                    setUpdateColumns(!updateColumns);
                    setSuccesMsg("Colonne supprimée avec succès.");
                }
                else{
                    setErreurMsg("Suppression échouée. Veuillez rafraîchir la page.");
                }
            }catch{
                setErreurMsg("Suppression échouée. Veuillez rafraîchir la page.");
            }
        }

            if(columnDelete){
                deleteColumnFunc(columnDelete)
            }



     },[triggerColumnDel])

    async function changeBoardName(name) {
        try {
            const response = await fetch(`http://localhost:1337/api/columns/changeColumnName/${columnId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${jwt}`
                },
                body: JSON.stringify({
                    data: { newColumnName: name } 
                })
            });

            if (response.ok) {
                setIsInputVisible(false);
                setInputValue("")
                setUpdateColumns(!updateColumns)
            }else{
                setErreurMsg("La modification a échoué. Veuillez rafraîchir la page.");
            }
        } catch (error) {
            setErreurMsg("La modification a échoué. Veuillez rafraîchir la page.");
        }
    }



    return(
        <>      {infoWanted &&   <Cardinfo card={[cards[cardActiveId]]}/>}
                { askForValidation &&  <ValidationBox validationText={validationText}  setAskForValidation={setAskForValidation}  type={"column"} triggerColumnDel={triggerColumnDel} setTriggerColumnDel={setTriggerColumnDel} setColumnDelete={setColumnDelete}/>}

                <div  className="columnContainer" style={{ ...style, backgroundColor: columnColor }} ref={setNodeRef} 
            {...attributes} 
            {...listeners}>
                    <div className="columnTitle"> 
                        { isClicked && <ul className="columnOptionsContainer">
                                <li>Liste des actions <span className="columnDel"  onClick={()=>{setIsClicked(false)
                                    setInputValue("")
                                    setIsInputVisible(false)
                                }}  >❌</span></li>
                                <li ><span className="optionColumnsText" onClick={()=>{
                                    setColumnDelete(columnId)
                                    setValidationText(`supprimer le column "${title}"`)
                                    setAskForValidation(true)
                                }}>Supprimer</span></li>
                                <li ><span className="optionColumnsText" onClick={()=>setIsInputVisible(true)}>Renommer {isInputVisible && <label htmlFor={columnId}> <input className="changeNameColumn" type="text" id="columnId" htmlFor={columnId} placeholder="Nouveau Nom" value={inputValue} onChange={e=>{
                                    if(isCanBeColumn(e) && e.target.value.length <=30){
                                        setInputValue(e.target.value)
                                    }
                                } }  onKeyDown={e=>{
                                        if(e.key =="Enter"){
                                            if(inputValue.trim()=="")return;
                                            changeBoardName(inputValue);
                                            setIsInputVisible(false)
                                            setIsClicked(false)
                                        }
                                        if(e.key == "Escape"){
                                            setIsInputVisible(false)
                                            setInputValue("");
                                            
                                        }                                    

                                    
                                }} /></label>} </span> </li>
                        </ul>}{title} {!isClicked && <span className="columnOptionsButton" onClick={()=>setIsClicked(true)} >...</span>}</div>
                        
                        <ul className="cardsContainer">
                            {cards.length !== 0 ? cards.map((card,i) => {return(<Card  key={i} setInfoWanted={setInfoWanted} infoWanted={infoWanted} card={card} />)}) : <p>Aucune carte, veuillez en ajouter une.</p> }
                            <li className="carteAdd" onClick={()=>{createCarte(columnId)}}>➕ Ajouter une carte</li>
                        </ul>
                </div>        
        </>
        
    );
}

export default Columns;




