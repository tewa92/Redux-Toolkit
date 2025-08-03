const store = require("./app/store")
const cakeActions = require("./features/cake/cakeSlice").cakeActions
const iceCreamActions = require("./features/iceCream/iceCreamSlice").iceCreamActions


console.log("initial value", store.getState())
const unsubscribe = store.subscribe(() => {})

store.dispatch(cakeActions.ordered())
store.dispatch(cakeActions.ordered())
store.dispatch(cakeActions.ordered())
store.dispatch(cakeActions.restoked(2))

store.dispatch(iceCreamActions.ordered())
store.dispatch(iceCreamActions.ordered())
store.dispatch(iceCreamActions.ordered())
store.dispatch(iceCreamActions.restoked(2))



unsubscribe()