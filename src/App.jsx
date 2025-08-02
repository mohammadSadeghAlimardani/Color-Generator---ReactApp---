import { useState } from "react";
import "./App.css";
import Values from "values.js";

const App = () => {
    const [value, setValue] = useState("");
    const [isValidColor, setIsValidColor] = useState(true);
    const [displayMainColor, setDisplayMainColor] = useState("none");
    const [shadesColors, setShadesColors] = useState([]);
    const [tintsColors, setTintsColors] = useState([]);

    const handleValue = (event) => {
        setValue(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        try {
            const color = new Values(`${value}`);
            setShadesColors(color.shades(10));
            setTintsColors(color.tints(10).reverse());
            setDisplayMainColor("block");
            setIsValidColor(true);
        } catch (error) {
            setIsValidColor(false);
        }
    };
    return (
        <div className="app">
            <div className="app-container section-center">
                <header>
                    <h2 style={{ color: `${value}` }}>color generator</h2>
                    <form onSubmit={handleSubmit}>
                        <input type="color" onChange={handleValue} />
                        <input
                            type="text"
                            placeholder="#f15025"
                            value={value}
                            onChange={handleValue}
                        />
                        <button className="btn btn-primary" type="submit">
                            submit
                        </button>
                    </form>
                </header>
                {isValidColor ? (
                    <div className="color-boxes column column-6">
                        {tintsColors.map((tintColor) => {
                            const { hex, weight } = tintColor;
                            return (
                                <div
                                    key={hex}
                                    className="box"
                                    style={{ backgroundColor: `#${hex}` }}
                                >
                                    <h3>{weight}%</h3>
                                    <h3>#{hex}</h3>
                                </div>
                            );
                        })}
                        <div
                            key={value}
                            className="box"
                            style={{
                                backgroundColor: `${value}`,
                                display: `${displayMainColor}`,
                            }}
                        >
                            <h3>0%</h3>
                            <h3>{value}</h3>
                        </div>
                        {shadesColors.map((shadeColor) => {
                            const { hex, weight } = shadeColor;
                            return (
                                <div
                                    key={hex}
                                    className="box"
                                    style={{ backgroundColor: `#${hex}` }}
                                >
                                    <h3 style={{ color: "white" }}>
                                        {weight}%
                                    </h3>
                                    <h3 style={{ color: "white" }}>#{hex}</h3>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="alert alert-danger">
                        <div className="alert-icon">&#10799;</div>
                        <p>
                            This color does not exists, please try another color
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default App;
