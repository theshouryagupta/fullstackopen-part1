import { useState } from 'react';

const Button = ({onClick, text}) => {
  return <button onClick={onClick}>{text}</button>
}

const StatisticsLine = ({text, value}) => {
  return (
    <tr>
      <td>{text}</td>
      <td>{value}</td>
    </tr>
  )
}

const Statistics = ({ good, neutral, bad, total, average, positivePercent }) => {

  if (total === 0) {
    return <p>No feedback given</p>
  }
  return (
    <table>
      <tbody>
        <StatisticsLine text="good" value={good} />
        <StatisticsLine text="neutral" value={neutral} />
        <StatisticsLine text="bad" value={bad} />
        <StatisticsLine text="all" value={total} />
        <StatisticsLine text="average" value={average} />
        <StatisticsLine text="positive" value={positivePercent} />
      </tbody>
    </table>
  )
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
      <Statistics good={good} neutral={neutral} bad={bad} total={total} average={average} positivePercent={positivePercent + ' %'}/>
    </div>
  )
}

export default App;
