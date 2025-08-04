import React from 'react'
import { useSelector, useDispatch } from "react-redux";
import { ordered, restocked } from './iceCreamSlice';


export const IceCreamView = () => {
    const [Value, setValue] = React.useState(1);
    const numOfIceCreams = useSelector((state) => state.iceCream.numOfIceCream);
    const dispatch = useDispatch();
  return (
    <div>
      <h2>Number of ice creams {numOfIceCreams}</h2>
      <button onClick={() => dispatch(ordered())}>Ordered ice cream</button>
      <input type="number" value={Value} onChange={(e) => setValue(parseInt(e.target.value))} />
      <button onClick={() => dispatch(restocked(Value))}>Restocked ice cream</button>
    </div>
  );
}
