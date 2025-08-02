import "./styles.css";
import IMAGE from "./image.png";
import LOGO from "./logo.svg";
import { ClickCounter } from "./ClickCounter";

export const App = () => {
    return (
        <div>
            <h1>Hi Hello World!</h1>
            <h2>{process.env.NODE_ENV}</h2>
            <h2>{process.env.name}</h2>
            <img src={IMAGE} alt="image" width={500} height={500} />
            <img src={LOGO} alt="image" width={500} height={500} />
            <ClickCounter />
        </div>
    );
};
