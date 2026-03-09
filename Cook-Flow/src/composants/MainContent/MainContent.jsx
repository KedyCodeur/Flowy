import React, { useRef, useEffect , useState} from "react";
import './MainContent.css'
import './Columns/Columns.css'
import BoardsBar from './BoardsBare'
import Column from './Columns/Column'

import { DndContext, closestCorners,PointerSensor,useSensor,useSensors,TouchSensor} from '@dnd-kit/core';
import { arrayMove, SortableContext, horizontalListSortingStrategy } from '@dnd-kit/sortable';

function MainContent({columnColor,background,navHeight,setSuccesMsg,setErreurMsg}){
    
    const[updateBoards,setUpdateBoards]=useState(false)
    const [boards, setBoards] = useState([])
    const[isZeroColumn,setIsZeroColumn] = useState(true)
    const jwt = !!localStorage.getItem("jwt") ?  localStorage.getItem("jwt"):sessionStorage.getItem("jwt")
    const[boardActive,setBoardActive] = useState(null)
    const[statusBoards,setStatusBoards]=useState("En Chargement...")

    
    
    const [columns, setColumns] = useState([])
    const [updateColumns,setUpdateColumns]=useState(true)

    const [lenColumns,setLenColums]=useState(columns.length)

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: { distance: 8 } 
        }),
        useSensor(TouchSensor, {
            activationConstraint: {
                delay: 250, 
                tolerance: 5,
            }
        })
    );
  
    useEffect(() => {
            async function getUserBoards(jwt) {
                try{
                    const demande = await fetch(
                    "http://localhost:1337/api/boards/getUserBoards",
                    {   
                        headers: {
                            "Authorization": `Bearer ${jwt}`
                        }
                    }
                );
                const data = await demande.json();

                if(demande.ok){
                     if (data && data.length > 0) {
                        setBoards(data);
                        setBoardActive(data[0].id)

                  
                    }else{
                        setStatusBoards("Créer Un Tableau")
                    }
                }
                
                else{
                   setErreurMsg("Erreur de chargement. Veuillez rafraîchir la page.");
                   setStatusBoards("Veuillez rafraîchir la page.")
                }

                }catch{
                    setErreurMsg("Erreur de chargement. Veuillez rafraîchir la page.");
                    setStatusBoards("Veuillez rafraîchir la page.")
                }

               
            }

           
            getUserBoards(jwt);
            if(boards.length > 1){
                console.log(boards.filter((board) => board.id !== -1));
            }            


        }, [updateBoards]); 

        async function keepOrderSafe(columns){
            const allColumns = columns.map((column,i) => {return({id : column.id,order : i + 1})})
            
            try {
                const response = await fetch(`http://localhost:1337/api/columns/orderChange`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${jwt}`
                    },
                    body: JSON.stringify({
                        columns: allColumns
                    })
                });

                if (response.ok) {

                }else{
                    setErreurMsg("La mise à jour de l'ordre a échoué. Veuillez rafraîchir la page.");
                }
            } catch (error) {
                setErreurMsg("La mise à jour de l'ordre a échoué. Veuillez rafraîchir la page.");
            }
        }
        
        async function updateTaskOrder(allCards) {
            try {
                const response = await fetch('http://localhost:1337/api/tasks/orderChange', {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${jwt}` 
                    },
                    body: JSON.stringify({ 
                        cards: allCards 
                    })
                });

                if (!response.ok) {
                    setErreurMsg("Impossible de sauvegarder l'ordre. Veuillez rafraîchir.");
                }
                    
                

            
            } catch (error) {
                setErreurMsg("Impossible de sauvegarder l'ordre. Veuillez rafraîchir.");
            }
        }

    useEffect(() => {


        
        async function getColumnsCards(){
        try {
                const response = await fetch(`http://localhost:1337/api/columns/getActiveBoardElements/${boardActive}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${jwt}`
                }
                });

             
                const data = await response.json();

                
                if (response.ok) {
                console.log(data)
                const orderedColums=data.sort((a, b) => a.order - b.order);
                
                orderedColums.map((column,i) => {
                    if(column.cards){
                        const cards = column.cards.sort((a, b) => a.order - b.order);
                        orderedColums[i].cards = cards;
                    }

                })


                
                setColumns(orderedColums)
                setIsZeroColumn(false)
                if(lenColumns != orderedColums.length){
                    await keepOrderSafe(orderedColums)
                    setLenColums(orderedColums.length)
                }

                } else {
                setErreurMsg("Chargement échoué. Veuillez rafraîchir la page.");
                }

            } catch(err) {
                console.log(err)
                setErreurMsg("Chargement échoué. Veuillez rafraîchir la page.");
            }
        };

        if (boardActive) {
        getColumnsCards();
        }
 
    }, [boardActive,updateColumns]);



    const [numberColumn,setNumberColumn]=useState(0)

    async function createColumn() {
        if(!boardActive){
            setErreurMsg("Veuillez d'abord créer un tableau.");
            return;
        }
        try {
           
            const response = await fetch("http://localhost:1337/api/columns/createUserColumn", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${jwt}`
                },
                body: JSON.stringify({
                    data: {
                        columnName:`Nouvelle Column ${numberColumn == 0 ? "" : numberColumn}`,
                        boardId: boardActive,
                        order:columns.length + 1
                    }   
                })
            });

            if (response.ok) {

                setNumberColumn(numberColumn+1)
                setUpdateColumns(!updateColumns)
            } else {
                setErreurMsg("Création échouée. Veuillez rafraîchir la page.");
            }
        } catch  {     

            setErreurMsg("Création échouée. Veuillez rafraîchir la page.");

        }
    }



    function orderExchange(e) {
        const { active, over } = e;

    
        if (!over || active.id === over.id) return;

        setColumns((items) => {
          
            const activeIndex = items.findIndex(item => item.id === active.id);
            const overIndex = items.findIndex(item => item.id === over.id);
            
            
            const columnsNew = arrayMove(items, activeIndex, overIndex);
            
            const ordersChanged = columnsNew.map((col, index) => ({
                ...col,
                order: index + 1 
            }));

            keepOrderSafe(ordersChanged); 
            
            return ordersChanged; 
        });
    }

    return(
        <>
        
        <div className="bodyFake"   style={{ backgroundImage: `url(${background})`}}> </div>

        <div className="orderchange" style={["purple","maroon","black","blue","cadetblue"].includes(columnColor) ? {color:"white"}:{color:"black"}}>
            <BoardsBar navHeight={navHeight} boards={boards} setBoards={setBoards} setBoardActive={setBoardActive} boardActive={boardActive} setUpdateBoards={setUpdateBoards} updateBoards={updateBoards} setSuccesMsg={setSuccesMsg} setErreurMsg={setErreurMsg}  statusBoards={statusBoards}/>
            <DndContext collisionDetection={closestCorners} onDragEnd={orderExchange} sensors={sensors}>
                <ul className="ulColumns" style={{marginTop:`${navHeight + 50}px`}}>
                    
                    {columns.length == 0 && <p className="placeholderColumn">Aucune colonne créée. Cliquez sur le bouton "+" pour commencer.</p>}
                    <SortableContext items={columns} strategy={horizontalListSortingStrategy}>
                        {columns.map((column,i) => { return(<li key={column.id}><Column columnColor={columnColor}  setSuccesMsg={setSuccesMsg} setErreurMsg={setErreurMsg} title={columns[i].columnName} columnId={column.id} setUpdateColumns={setUpdateColumns} updateColumns={updateColumns} cards={column.cards} /></li>)})}
                    </SortableContext>
                    <li className="ColumnAdd" style={{backgroundColor:columnColor}} onClick={createColumn}>➕</li>
                </ul>
            </DndContext>    
        </div>
        </>
        
    );
}

export default MainContent;