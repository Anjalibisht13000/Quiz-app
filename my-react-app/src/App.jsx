import React, {useState,useEffect} from "react";

function App() {
  
  const [questions,setQuestions] = useState([]);
  const [current,setCurrent] = useState(0);
  const [selected , setSelected] = useState("");
  const [score,setScore] = useState(0);
  const [feedback,setFeedback] = useState("");
  const [timeLeft,setTimeLeft] = useState(15);
  const [loading,setLoading] = useState(true);


  useEffect(() => {
    fetchQuiz();
   
  },[]
);

const fetchQuiz = async () => {
  try {
    const response = await fetch(
      "https://opentdb.com/api.php?amount=10&type = multiple"
    );

    const data = await response.json();

    const formatted = data.results.map((q) => ({
      question: q.question,
      options: shuffle([
        ...q.incorrect_answers,
        q.correct_answer,
      ]),
      answer: q.correct_answer,
    }));

    setQuestions(formatted);
    localStorage.setItem("quiz",JSON.stringify(formatted));

    setLoading(false);

  }

  catch(error){
    const cached = localStorage.getItem("quiz");

    if (cached){
      setQuestions(JSON.parset(cached));
    }
    setLoading(false);
  }
};

useEffect(()=>{
  if(!questions.length) return;

  const timer = setInterval(()=>{
    setTimeLeft((prev) => {
      if(prev === 1){
        nextQuestion();
        return 15;
      }
      return prev - 1;
    });
  },1000);
  return ( )=> clearInterval(timer);
},[current,questions]);

const shuffle = (arr) => {
  return [...arr].sort(() => Math.random() - 0.5);
};

const checkAnswer = () => {
  if(selected === questions[current].answer){
    setScore(score+1);
    setFeedback("correct !");
  }
    else{
      setFeedback(
        `Wrong ! correct Answer: ${questions[current].answer}`
      );
    }
  
};

const nextQuestion = () => {
  setSelected("");
  setFeedback("");

  if(current< questions.length -1){
    setCurrent(current + 1 );

  }
  else{
    alert(`Quiz finished ! Score: ${score}/${questions.length}`);
  }

  setTimeLeft(15);
};
  if(loading) return <h2> Loading quiz...</h2>;
  const progress = ((current +1)/ questions.length)* 100;

  return (
    <div style = {{ padding :"20px"}}>
      <h1>React quiz app </h1>
      <h3> score:{score}</h3>  
      <h3>Timer: {timeLeft}</h3>
      <div style = {{
        width:"100%",
        background:"#ddd",
        height:"20px",
      }}>
        <div style = {{
        width:`${progress}%`,
        background:"green",
        height:"20px",
      }}>

      </div>
      </div>

        <p> 
          Question {current +1 } of {questions.length}

        </p>
        <h2 dangerouslySetInnerHTML={{
          __html: questions[current].question,

        }}
        />
      {
        questions[current].options.map((option,index)=>
        (
          <div key = {index}>
            <input
              type = "radio"
              name = "answer"
              value= {option}
              checked = { selected === option}
              onChange={(e) => setSelected(e.target.value)

              }
              />
              {option}
              </div>
        ))
      }

<br/>
      <button onClick={checkAnswer}> Submmit Answer </button>
      <button onClick={nextQuestion}> Next Question  </button>
      <h3> {feedback}</h3>
    </div>


  );
}

export default App;