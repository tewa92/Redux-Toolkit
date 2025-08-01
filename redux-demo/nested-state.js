const redux = require('redux')
const createStore = redux.createStore
const produce = require("immer").produce


const initialState = {
	name : "Tewachew",
	address: {
		street: "Main stree 234" ,
		city: "Yeka",
		state: "Addis Ababa"
	},
}

const STREET_UPDATE ="STREET_UPDATE"

function updateStreet(street) {
	return {
		type: STREET_UPDATE,
		payload: street
	}
}

const reducer = (state = initialState, action)=>{
	switch(action.type){
		case STREET_UPDATE:
			/*return {
				...state,
				address: {
					...state.address,
					street: action.payload
				}
			}*/
			return produce(state, (draft)=>{
				draft.address.street = action.payload
			})
		default:
			return state
	}
}


const store = createStore(reducer);
console.log("Initial state", store.getState());

const unsubscribe = store.subscribe(() =>{
	console.log("Updated value", store.getState())
})
store.dispatch(updateStreet("abbe"))

unsubscribe()