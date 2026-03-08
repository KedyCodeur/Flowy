
import { forwardRef, useState } from 'react';
import './ValidationBox.css'
function ValidationBox({validationText,setTriggerBoardDel,triggerBoardDel,setAskForValidation,setBoardDelete}){
    
    function response(answer){
        if(answer){
            
            setAskForValidation(false)
            setTriggerBoardDel(!triggerBoardDel)
            
        }
        else{
            setAskForValidation(false)
            setBoardDelete(null)
        }

        }
    useState(
        
        function boardDelete(){
            
        }
    )
    return(<>
            <div className="validationContainer">

            <p>Etes vous sur que vous voulez {validationText} ?</p>

            <div className="validationButtonContainer">
                <button onClick={()=>response(false)}>Annuler</button>
                <button onClick={()=>response(true)}>Confirmer</button>
            </div>
    </div>
    
    
    </>);
}

export default ValidationBox;