import { useState, useEffect } from "react";

export default function useDate() {
    const [date, setdate] = useState(new Date())
    useEffect(() => {
        const interval = setInterval(() => {
            setdate(new Date())
        }, 1000);
        return () => clearInterval(interval)
    }, [])
    return date
}