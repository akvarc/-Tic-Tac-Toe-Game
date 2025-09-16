import React, { useState } from 'react'

const GameBoard = ({onSelectSquare , board}) => {
    
    
    // const [gameBoard,setGameboard] = useState(intialGameBoard);
    // function handleSelectSquare(rowindex,colindex , ){
    //     setGameboard((prevgameBoard)=>{
    //         const updateboard = [...prevgameBoard.map(innerArray =>[...innerArray])];
    //         updateboard[rowindex][colindex]=activeplayersymbol;
    //         return updateboard;
    //     });
    //     onSelectSquare();
    // }
  return (
    <ol id="game-board">
        {board.map((row,rowindex)=> <li key={rowindex}>
            <ol>
                {row.map((playersymbol,colindex)=> <li key={colindex}><button
                onClick={()=>onSelectSquare(rowindex,colindex)} disabled={playersymbol!==null}>{playersymbol}</button></li>) }
            </ol>
        </li> )}
    </ol>
  )
}

export default GameBoard