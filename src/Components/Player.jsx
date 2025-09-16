import React, { useState } from 'react'

const Player = ({intialName,symbol,isActive,onChangeName}) => {
    const [playername,setplayername]=useState(intialName);
    const [isEditing,setisEditing] = useState(false);
    function handleEditClick(){
        setisEditing((editing)=>!editing);
        if(isEditing){
        onChangeName(symbol,playername);}
    }
    function handlChange(event){
      setplayername(event.target.value);

    }
    //let btncaption='Edit';
    //let playername = <span className="player-name">{name} </span>;
    //if(setisEditing){
     // playername = <input type="text" required va /> ;

//btncaption='Save';
    //}
    // {!isEditing ? (<span className="player-name">{name} </span>) : (<input type="text" required /> )}
    
  return (
   <li className={isActive ? 'active' 
    :undefined
   }><span className="player">
            {!isEditing ? (<span className="player-name">{playername} </span>) :
             (<input type="text" required value={playername} onChange={handlChange}/> )}
    
            <span className="player-symbol">{symbol}</span>
             </span>
             <button onClick={handleEditClick}>{isEditing ? 'Save':'Edit'}</button>
            </li>
  )
}

export default Player