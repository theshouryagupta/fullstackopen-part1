import { useState } from 'react';

const Button = ({onClick, text}) => {
  return <button onClick={onClick}>{text}</button>
}

const App = () => {
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);
  const [total, setTotal] = useState(0)
  const [average, setAverage] = useState(0)
  const [positivePercent, setPositivePercent] = useState(0)

  const handleGoodFeedback = () => {
    const updatedGood = good + 1
    setGood(updatedGood)
    const updatedTotal = total + 1
    setTotal(updatedTotal)
    setAverage(((updatedGood * 1) + (neutral * 0) - (bad * 1)) / updatedTotal)
    setPositivePercent((updatedGood/updatedTotal) * 100)
  }

  const handleNeutralFeedback = () => {
    const updatedNeutral = neutral + 1
    setNeutral(updatedNeutral)
    const updatedTotal = total + 1
    setTotal(updatedTotal)
    setAverage(((good * 1) + (updatedNeutral * 0) - (bad * 1)) / updatedTotal)
    setPositivePercent((good/updatedTotal) * 100)
  }

  const handleBadFeedback = () => {
    const updatedBad = bad + 1
    setBad(updatedBad)
    const updatedTotal = total + 1
    setTotal(updatedTotal)
    setAverage(((good * 1) + (neutral * 0) - (updatedBad * 1)) / updatedTotal)
    setPositivePercent((good/updatedTotal) * 100)
  }

  return (
    <div>
      <h1>give feedback</h1>
      <Button onClick={handleGoodFeedback} text="good"/>
      <Button onClick={handleNeutralFeedback} text="neutral"/>
      <Button onClick={handleBadFeedback} text="bad" />
      <h1>statistics</h1>
      <p>good {good}</p>
      <p>neutral {neutral}</p>
      <p>bad {bad}</p>
      <p>all {total}</p>
      <p>average {average}</p>
      <p>positive {positivePercent} %</p>
    </div>
  )
}

export default App;
