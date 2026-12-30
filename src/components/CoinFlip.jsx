import React,{useState, useRef, useEffect} from 'react'
import coins from './Coin.json'


function CoinFlip(){
    const [result , setResult] = useState(null);
    const [isFlipping, setIsFlipping] = useState(false);
    const [history, setHistory]= useState([]);
    const timer = useRef(null);

    // stop the pending flip if the component is removed
    useEffect(()=> {
        return ()=>clearTimeout(timer.current); 
    }, [])

    const handFlipCoin =()=>{
        setIsFlipping(true);
        timer.current = setTimeout(()=>{
            const randomNum = Math.floor(Math.random() * 2);
            const coin = coins[randomNum];
            setResult(coin);
            setHistory(prev => [...prev, coin.side]);
            setIsFlipping(false);
        },1000);
    }
    //history 
    const headsCount = history.filter(side => side === "Head").length;
    const tailsCount = history.length - headsCount;

    // before the first flip, show the heads side

  const shown = result || coins[0];
    return(
        <>
            <div className='coin-flip'>
            <h1>Flip a Coin</h1>
            <h2>Multiplayer coin flip</h2>
            <h2>Multiplayer dice roller</h2>
            <img  className={isFlipping ? "coin flipping" : "coin"}
                src={shown.image}  
                alt={shown.side}/>
                <p> {isFlipping ? "Flipping..." : result ? result.side : "not flipping yet" }</p>
            <button className='coin-flip-button' onClick={()=> handFlipCoin()} disabled={isFlipping}>Flip the coin </button>
            
            </div>
            <p> Heads:{headsCount}, Tails: {tailsCount}</p>
            <ol>
                {
                    history.map((side, index) =>(
                        <li key={(index)}>{side}</li>
                    ))
                }
            </ol>
        </>
    )
}

export default CoinFlip;
