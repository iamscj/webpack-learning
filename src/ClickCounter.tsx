import { useCallback, useState } from "react";

export const ClickCounter = () => {
    const [count, setCount] = useState(0);

    const handleClick = useCallback(() => {
        setCount(count + 1);
    }, [count]);

    return (
        <div>
            <button onClick={handleClick}>Count: {count}</button>
        </div>
    );
};
