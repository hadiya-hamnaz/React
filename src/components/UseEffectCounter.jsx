
import React, { useEffect, useState } from "react";

function UseEffectCounter() {

  const [increment, setIncrement] = useState(0);
  const [decrement, setDecrement] = useState(0);

  useEffect(() => {
    console.log("count changed");
  });

  return (
    <div>

      <h2>UseEffect Counter</h2>

      {increment}
      <br/>
       {decrement}
       <br/>

      <button onClick={() => setIncrement(increment + 1)}>
        +
      </button>

      <br />
      <br />

      <button onClick={() => setDecrement(decrement - 1)}>
        -
      </button>

    </div>
  );
}

export default UseEffectCounter

