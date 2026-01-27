import { useState } from "react";

export default function useSwitch() {
    const [isOn, toogle] = useState(false)
    const isToggle = () => toogle(!isOn)
    return [isOn, isToggle]
}