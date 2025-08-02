const createSlice = require("@reduxjs/toolkit")

const initialValue = {
	numOfCakes = 10
}

const cakeSlice = createSlice({
	name: "cake",
	initialValue,
	reducers: {
		ordered: (state) => {
			state.numOfCakes--
		}
		restoked: (state, action) =>{
			state.numOfCakes += action.payload
		}
	}
})

module.exports = cakeSlice.reducer
module.exports.cakeActions = cakeSlice.actions
