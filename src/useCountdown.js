import { useState, useRef, useCallback, useMemo, useEffect } from "react";

function useCountdown(initialTime){
    const [count,setCount] = useState(initialTime)
    const timerRef = useRef(null)

    const createTimer = useCallback(()=>{
        if(timerRef.current) return

        timerRef.current = setInterval(()=>{
            setCount(pre=>{
                if(pre<=0){
                    clearInterval(timerRef.current)
                    timerRef.current = null
                    return 0
            }
                return pre-1
            })
        },1000)
    },[])
    //hhhhh

    const clearTimer = useCallback(()=>{
        if(timerRef.current){
            clearInterval(timerRef.current)
            timerRef.current=null
        }
    },[])

    const resetTimer = useCallback(()=>{
        clearTimer()
        setCount(initialTime)
    },[initialTime, clearTimer])

    useEffect(()=>{
        return ()=>clearTimer()
    },[])

    return {count, createTimer, clearTimer, resetTimer}
}

export default useCountdown