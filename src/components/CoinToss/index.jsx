import './index.css'
import {useState} from 'react'
const CoinToss=()=>{
const [answer,setAnswer]=useState(0)
const [counthead,setCountHead]=useState(0)
const [countTail,setCountTail]=useState(0)
const tosscoin=()=>{
let result=Math.floor((Math.random()*2))
setAnswer(result)
if (result==1){
    setCountHead(prevcounthead=>prevcounthead+1)
}else{
    setCountTail(prevcountTail=>prevcountTail+1)
} 
}
    return(
        <div className='background'>
            <div className='p1'>
                <h1 style={{color: '#a35200', textAlign: 'center', paddingTop: '50px'}}>Coin Toss Game</h1>
                <h3 style={{textAlign:"center"}}>Heads (or) Tails</h3>
                <div>
                    <img src={answer?'https://assets.ccbp.in/frontend/react-js/heads-img.png':'https://assets.ccbp.in/frontend/react-js/tails-img.png'} alt="coin" className='img1'/>
                </div>
                <button onClick={tosscoin}
                type="button"
                style={{  color: '#a35200',
            backgroundColor: '#f9d423',
            height: '30px',
            marginLeft: '220px',
            marginTop: '20px',
            borderRadius: '5px',
            border: 'none',}}>Toss Coin</button>
            
            <div className='end'>
                <p>Total :{counthead+countTail}</p>
                <p>Heads :{counthead}</p>
                <p>Tails :{countTail}</p>
            </div>
            </div>
        </div>
    )
}

export default CoinToss