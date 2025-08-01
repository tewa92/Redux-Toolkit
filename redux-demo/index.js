const redux = require('redux')
const createStore = redux.createStore

const CAKE_ORDER = "CAKE_ORDER";
const CAKE_RESTOCKED ="CAKE_RESTOCKED";


function orderCake(){
	return {
		type: CAKE_ORDER,
		payload: 1
	}
}

function restokeCake(qty = 1){
	return{
		type: CAKE_RESTOCKED,
		payload: qty
	}
}

const initialState = {
	numOfCakes: 10,
}


//reducer
// (prevState, action) => newState;

const reducer = (state = initialState, action)=>{
	switch(action.type){
		case CAKE_ORDER:
			return{
				...state,
				numOfCakes: state.numOfCakes - 1,
			}
		case CAKE_RESTOCKED:
			return {
				...state,
				numOfCakes: state.numOfCakes + action.payload,
			}
		default:
			return state			
	}
}

const store = createStore(reducer)
console.log("initial state", store.getState())
//console.log("initial state", store)

const unsubscribe = store.subscribe(() => console.log("Updated value", store.getState()))

store.dispatch(orderCake())
store.dispatch(orderCake())
store.dispatch(orderCake())
store.dispatch(restokeCake(2))

unsubscribe()