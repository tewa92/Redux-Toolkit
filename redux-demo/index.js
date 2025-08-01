const CAKE_ORDER = "CAKE_ORDER";


function orderCake(){
	return {
		type: CAKE_ORDER,
		quantity: 1
	}
}

const initialState = {
	numOfCakes = 10,
}


//reducer
(prevState, action) => newState;

const reducer = (state = initialState, action)=>{
	switch(action.type){
	case CAKE_ORDER:
		return{
			...state,
			numOfCakes: state.numOfCakes -1
		}
	default:
		return{
			state
		}
	}
}