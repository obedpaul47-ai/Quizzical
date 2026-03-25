import React from "react"
import Quiz from "./Quiz"

export default function App(){
  const [display, setDisplay] = React.useState(true)
  function getQustion() {
      setDisplay(prev => !prev)
    
  }
    
    return(
      <>
      {display ?
        <header>
            <h1>Quizzical</h1>
            <p>Test you Soccer knowlage with random questions</p> 
            <button onClick={getQustion}>Start Qius</button>
        </header> :
        <section className="quiz-questins">
        < Quiz />
        </section>
        }
      </>
        
        )
}