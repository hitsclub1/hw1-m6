import{ useState } from 'react'
import Button from './Button'
import Num from './Num'

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <div style={{
      textAlign: 'center'
      }}>
        <Num count={count} />
        <Button count={count} setCount={setCount} />
      
    </div>
  )
}

