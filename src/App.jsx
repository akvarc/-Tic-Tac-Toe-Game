import { useState } from "react"
import GameBoard from "./Components/GameBoard"
import Player from "./Components/Player"
import Log from "./Components/Log";
import { WINNING_COMBINATIONS } from "./winning-combinations";
import GameOver from "./Components/GameOver";
import { use } from "react";




const INTIAL_GAME_BOARD=[
    [null,null,null],
[null,null,null],
[null,null,null]
] ;

function deriveActivePlayer(gameTurns){
  let currentplayer='X';
      if(gameTurns.length > 0 && gameTurns[0].player==='X'){
        currentplayer='O';
      }

    return currentplayer;

}
function derivegameboard(gameTurns){
  let gameBoard = [...INTIAL_GAME_BOARD.map(array=>[...array ])];

    for(const turn of gameTurns ){
        const {square , player}=turn;
        const {row,col} = square;

        gameBoard[row][col]=player;
    }
    return gameBoard;
}


function deriveWinner(gameBoard,players){
   let winner= null;
  for (const combinations of WINNING_COMBINATIONS) {
    const firstsquaresymbol = gameBoard[combinations[0].row][combinations[0].column];
    const secondsquaresymbol = gameBoard[combinations[1].row][combinations[1].column];
    const thirdsquaresymbol= gameBoard[combinations[2].row][combinations[2].column];

    if(firstsquaresymbol && firstsquaresymbol===secondsquaresymbol && firstsquaresymbol===thirdsquaresymbol){
      winner=players[firstsquaresymbol];
    }
  }
 return winner;

}

function App() {
  const [players,setplayers]=useState({
  X:'Player 1',
  O:'Player 2',
});
  const[gameTurns,setGameTurns]=useState([]);
  const activeplayer = deriveActivePlayer(gameTurns); 
  const gameBoard= derivegameboard(gameTurns);
    const winner = deriveWinner(gameBoard,players);
  const hasDraw = gameTurns.length==9 && !winner;

  function handleSelectSquare(rowindex,colindex) {

    setGameTurns(prevturns=>{
     const currentplayer = deriveActivePlayer(prevturns);
      const updateTurns = [{square:{row:rowindex , col:colindex},player:activeplayer},...prevturns];
      return updateTurns;
    })
    
  }
  function handleRestart(){
    setGameTurns([]);
  }

  function handlePlayerNameChange(symbol,newName){
    setplayers(prevPlayer=>{
      return{
        ...prevPlayer,
      [symbol]: newName
      };
    });

  }
  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
         <Player intialName="Player-1"  symbol="X"  isActive={activeplayer =='X' } onChangeName={handlePlayerNameChange} />
         <Player intialName="Player-2" symbol="O"   isActive={activeplayer =='O'  } onChangeName={handlePlayerNameChange}/>
         
        </ol>
        {(winner || hasDraw) && <GameOver winner={winner} onRestart={handleRestart}/> }
<GameBoard onSelectSquare={handleSelectSquare} board={gameBoard}/> 
      </div>
<Log turns={gameTurns}/>
    </main>
  )
}

export default App
