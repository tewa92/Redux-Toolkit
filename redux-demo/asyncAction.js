const redux = require("redux")
const thunkMiddleware = require("redux-thunk").thunk
console.log("Thunk middleware:", thunkMiddleware)

const axios = require("axios")

const createStore = redux.createStore
const applyMiddleware = redux.applyMiddleware


const initialState = {
	loading: false,
	users: [],
	error: ""
}

const FETCHE_USERS_REQUESTED = "FETCHE_USERS_REQUESTED"
const FETCHE_USERS_SUCCESS = "FETCHE_USERS_SUCCESS"
const FETCHE_USERS_FAILURE = "FETCHE_USERS_FAILURE"

const fetcheUserRequest = () => {
	return {
		type: FETCHE_USERS_REQUESTED
	}
}

const fetcheUserSuccess = users => {
	return {
		type: FETCHE_USERS_SUCCESS,
		payload: users
	}
}

const fetcheUserFailure = error => {
	return {
		type: FETCHE_USERS_FAILURE,
		payload: error
	}
}

const fetchUser = () =>{
	return function (dispatch){
		dispatch(fetcheUserRequest())
		axios.get("https://jsonplaceholder.typicode.com/userss")
		.then((response) =>{
			// response.data is a users
			const users = response.data.map(user => user.id)
			dispatch(fetcheUserSuccess(users))
		})
		.catch((error) => {
			//response.error is a message
			dispatch(fetcheUserFailure(error.message))
		})
	}
}


const reducer = (state = initialState, action ) => {
	switch(action.type){
		case FETCHE_USERS_REQUESTED:
			return{
				...state,
				loading: true
			} 
		case FETCHE_USERS_SUCCESS:
			return {
				loading: false,
				users: action.payload,
				error: ""
			}
		case FETCHE_USERS_FAILURE:
			return {
				loading: false,
				users: [],
				error: action.payload
			}
		default:
			return state
	}
}


const store = createStore(reducer, applyMiddleware(thunkMiddleware))
store.subscribe(() =>{console.log(store.getState())})
store.dispatch(fetchUser())
