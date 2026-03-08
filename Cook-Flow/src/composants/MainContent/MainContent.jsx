import React, { useRef, useEffect , useState} from "react";
import './MainContent.css'
import './Columns/Columns.css'
import BoardsBar from './BoardsBare'
import Column from './Columns/Column'
function MainContent({columnColor,background,navHeight,setSuccesMsg,setErreurMsg}){

    const[updateBoards,setUpdateBoards]=useState(false)
    const [boards, setBoards] = useState([])

    const jwt = !!localStorage.getItem("jwt") ?  localStorage.getItem("jwt"):sessionStorage.getItem("jwt")
    const[boardActive,setBoardActive] = useState(null)
    const[statusBoards,setStatusBoards]=useState("En Chargement...")

    
    const [columns, setColumns] = useState([])
    const [updateColumns,setUpdateColumns]=useState(true)


    const createdFlag = useRef(false)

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
                        setBoardActive(data[0].id); 
                  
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
                setColumns(data)
                } else {
                console.error("Board bulunamadı:", data);
                }

            } catch (error) {
                console.error("Bağlantı hatası:", error);
            }
        };

        if (boardActive) {
        getColumnsCards();
        }   
    }, [boardActive,updateColumns]);


    const [numberColumn,setNumberColumn]=useState(0)

    async function createColumn() {
        try {
           
            const response = await fetch("http://localhost:1337/api/columns/createUserColumn", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${jwt}`
                },
                body: JSON.stringify({
                    data: {
                        columnName:`Nouveau Column ${numberColumn == 0 ? "" : numberColumn}`,
                        boardId: boardActive 
                    }   
                })
            });

         
            if (response.ok) {

                setNumberColumn(numberColumn+1)
                setUpdateColumns(!updateColumns)
            } else {
                setErreurMsg("Eklenirken bir sorun oluştu.");
            }
        } catch (error) {
            console.error("Yaratma hatası:", error);
            setErreurMsg("Sunucuya bağlanılamadı.");
        }
    }



    

    return(
        <>
        
        <div className="bodyFake"   style={{ backgroundImage: `url(${background})`}}> </div>

        <div className="orderchange">
            <BoardsBar navHeight={navHeight} boards={boards} setBoards={setBoards} setBoardActive={setBoardActive} boardActive={boardActive} setUpdateBoards={setUpdateBoards} updateBoards={updateBoards} setSuccesMsg={setSuccesMsg} setErreurMsg={setErreurMsg}  statusBoards={statusBoards}/>
            <ul className="ulColumns" style={{marginTop:`${navHeight + 50}px`}}>
                {columns.map((column,i) => { return(<li key={column.id}><Column columnColor={columnColor} navHeight={navHeight} setSuccesMsg={setSuccesMsg} setErreurMsg={setErreurMsg} title={columns[i].columnName}/></li>)})}
                <li className="ColumnAdd" style={{backgroundColor:columnColor}} onClick={createColumn}>➕</li>
            </ul>
        </div>
        </>
        
    );
}

export default MainContent;