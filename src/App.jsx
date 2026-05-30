import { useEffect, useState, useRef, useCallback, useMemo } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import useCountdown from './useCountdown'

function App() {
  // const [count, setCount] = useState(3)
  // const timerRef = useRef(null)

  // const createCount = useMemo(()=>{
  //   return setInterval(()=>{
  //     setCount(pre=>{
  //       if (pre>0){
  //         return pre-1
  //       }
  //       else {
  //         clearInterval(timerRef.current)
  //         return 0
  //       }
  //     })
  //   },1000)
  // },[])

  // const createCount = useCallback(()=>{
  //   setInterval(()=>{
  //     setCount(pre=>{
  //       if (pre>0){
  //         return pre-1
  //       }
  //       else {
  //         clearInterval(timerRef.current)
  //         return 0
  //       }
  //     })
  //   },1000)
  // })

  // useEffect(()=>{
  //   timerRef.current = createCount()
  //   return ()=>clearInterval(timerRef.current)
  // },[])

  // useEffect(()=>{
  //   const timer=setInterval(()=>{
  //     setCount(pre=>{
  //       if (pre>0){
  //         return pre-1
  //       }
  //       else {
  //         clearInterval(timer)
  //         return 0
  //       }
  //     })
  //   },1000)

  //   return ()=>clearInterval(timer)
  // },[])

  // const timerRef = useRef(null)
  
  // useEffect(()=>{
  //   timerRef.current=setInterval(()=>{
  //     setCount(pre=>{
  //       if(pre<=0){
  //         clearInterval(timerRef.current)
  //         return 0
  //       }
  //       return pre-1
  //     })
  //   },1000)

  //   return ()=>clearInterval(timerRef.current)
  // },[])

  const {count, createTimer, clearTimer, resetTimer} = useCountdown(3)

  return (
    <>
      <div>{count}</div>
      <button onClick={createTimer}>开始</button>
      <button onClick={clearTimer}>结束</button>
      <button onClick={resetTimer}>重置</button>
    </>
  )
}

export default App
