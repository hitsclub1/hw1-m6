
    const Button = ({count, setCount}) => {
  return (
    <div>
        <button onClick={() => count < 15 && setCount(count + 1)}>+</button>
        <button onClick={() =>  count > 0 && setCount(count - 1)}>-</button>
        <button onClick={() => count < 15 && setCount(count + 5)}>+5</button>
        <button onClick={() => count > 0 && setCount(count - 5)}>-5</button>
        <button onClick={() => setCount(0)}>reset</button>
    </div>
  )
}

export default Button