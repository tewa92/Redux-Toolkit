const redux = require("redux")
const createStore = redux.createStore


const initialState = {
	loading: false,
	users: [],
	error: ""
}

const FETCHE_USERS_REQUESTED = "FETCHE_USERS_REQUESTED"
const FETCHE_USERS_SUCCESS = "FETCHE_USERS_SUCCESS"
const FETCHE_USERS_FAILURE = "FETCHE_USERS_FAILURE"

function fetcheUserRequest() {
	return {
		type: FETCHE_USERS_REQUESTED
	}
}

function fetcheUserSuccess(users) {
	return {
		type: FETCHE_USERS_SUCCESS,
		payload: users
	}
}

function fetcheUserFailure (error) {
	return {
		type: FETCHE_USERS_FAILURE,
		payload: error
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
				users: ""
				error: payload.error
			}
		default:
			return state
	}
}

const store = createStore(reducer)