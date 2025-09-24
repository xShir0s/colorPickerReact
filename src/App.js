import React, { useState } from 'react';
import './App.css';

function App() {
    const [backgroundColor, setBackgroundColor] = useState("#ff0000");
    const [rgb, setRgb] = useState("255, 0, 0")
    function getColor(ev) {
        const color = ev.target.value;
        const r = parseInt(color.substr(1,2), 16)
        const g = parseInt(color.substr(3,2), 16)
        const b = parseInt(color.substr(5,2), 16)
        setBackgroundColor(color);
        setRgb(  `${r},  ${g},  ${b}`)
        console.log(`Current color: ${color}`);
        console.log(`${r},  ${g},  ${b}`)

    }

    return (
        <div className="App" style={{ background: backgroundColor }}>
            <input
                className={"colorPicker"}
                onChange={getColor}
                id={"colorpicker"}
                type={"color"}
                value={backgroundColor}
            />
            <p>{backgroundColor}</p>
            <p>{rgb}</p>
        </div>
    );
}

export default App;