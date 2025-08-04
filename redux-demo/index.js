const redux = require('redux')
const createStore = redux.createStore
const bindActionCreators = redux.bindActionCreators
const combineReducers = redux.combineReducers
const applyMiddleware = redux.applyMiddleware

//const reduxLogger = require("redux-logger");
//const logger = reduxLogger.createLogger();


const CAKE_ORDER = "CAKE_ORDER";
const CAKE_RESTOCKED = "CAKE_RESTOCKED";
const ICECREAM_ORDER = "ICECREAM_ORDER";
const ICECREAM_RESTOCKED = "ICECREAM_RESTOCKED"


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

function orderIcecream(qty = 1) {
	return {
		type: ICECREAM_ORDER,
		payload: qty
	}
}

function restokeIceCream(qty = 1){
	return{
		type: ICECREAM_RESTOCKED,
		payload: qty
	}
}


const initialCakeState = {
	numOfCakes: 10,
}

const initiaIceCreamlState = {
	numOfIceCreams: 20,
}

//reducer
// (prevState, action) => newState;

const reducerCake = (state = initialCakeState, action)=>{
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


const reducerIceCream = (state = initiaIceCreamlState, action)=>{
	switch(action.type){
		case ICECREAM_ORDER:
			return{
				...state,
				numOfIceCreams: state.numOfIceCreams - 1,
			}
		case ICECREAM_RESTOCKED:
			return {
				...state,
				numOfIceCreams: state.numOfIceCreams + action.payload,
			}
		case CAKE_ORDER:
			return{
				...state,
				numOfIceCreams: state.numOfIceCreams - action.payload
			}
		default:
			return state			
	}
}

const rootReducer = combineReducers({
	cake: reducerCake,
	iceCream: reducerIceCream
})

const store = createStore(rootReducer)
console.log("initial state", store.getState())

const unsubscribe = store.subscribe(() => {
	console.log("updated value", store.getState())
})

/*store.dispatch(orderCake())
store.dispatch(orderCake())
store.dispatch(orderCake())
store.dispatch(restokeCake(2))*/

const action = bindActionCreators({
	orderCake,
	restokeCake,
	orderIcecream,
	restokeIceCream
}, store.dispatch)

action.orderCake()
action.orderCake()
action.orderCake()
action.restokeCake(6)
action.orderIcecream()
action.orderIcecream()
action.orderIcecream()
action.restokeIceCream(4)



unsubscribe()