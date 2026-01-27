import { useState, useEffect } from "react";

export default function useCustomPointer(componet) {
    const [position, setPosition] = useState({ x: 0, y: 0 })
    useEffect(() => {
        const handleMuoseMove = (e) => {
            setPosition({ x: e.clientX, y: e.clientY })
        }
        document.addEventListener("mousemove", handleMuoseMove)
        return () => {
            document.removeEventListener("mousemove", handleMuoseMove)
        }
    }, [])

    return (
        <div style={{
            position: "absolute",
            top: position.y,
            left: position.x,
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
            fontSize: "2rem"
        }}> {componet} </div>
    )
}