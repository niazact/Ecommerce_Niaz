import { createSlice, nanoid } from "@reduxjs/toolkit";

                   
const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        cartItems : localStorage.getItem('cartItems') ?
                    JSON.parse(localStorage.getItem('cartItems')) :[] ,
        shippingAddress: localStorage.getItem('shippingAddress') ?
                    JSON.parse(localStorage.getItem('shippingAddress')) :{address:'',country:'',city:'',postalcode:'',shippingprice:0} ,
        paymentMethod:  localStorage.getItem('paymentMethod') ?
                        JSON.parse(localStorage.getItem('paymentMethod')) :'',
        filter: 'all'
    },
    reducers: {
        addItemx: {
            reducer: (state, action) => {
                state.cartItems.push(action.payload)
                console.log(state.items)
            },
            prepare: (item) => {
                return {
                }
            }
        },
        addItem: (state, action) => {
            //state.items = [...state.items,action.payload] ;
            //console.log('add Item Payload :',action.payload)

            const cartItem = state.cartItems.find(t => t._id === action.payload._id);
            if (cartItem) {
                 cartItem.qty = action.payload.qty ;

            } else {
                let item = action.payload;
                item = { ...item, lineId: 5 * item._id, qty: item.qty }
                console.log('item :', item)

                state.cartItems.push(item)
                console.log('Object :', state.items)
            }
            localStorage.setItem('cartItems',JSON.stringify(state.cartItems))

        },
        saveShippingAddress: (state, action) => {
            state.shippingAddress = action.payload ;
            localStorage.setItem('shippingAddress',JSON.stringify(state.shippingAddress))
        },
        savePaymentMethod: (state, action) => {
            state.paymentMethod = action.payload ;
            localStorage.setItem('paymentMethod',JSON.stringify(state.paymentMethod))

        },
        clearCart: (state, action) => {
            state.paymentMethod =''
            state.shippingAddress=''
            state.cartItems=[]
            localStorage.removeItem('paymentMethod')
            localStorage.removeItem('shippingAddress')
            localStorage.removeItem('cartItems')
            


        },
        
              increaseItem: (state, action) => {
            const item = state.cartItems.find(t => t.id === action.payload);
            item.qty = item.qty + 1;
        },
        decreaseItem: (state, action) => {
            const item = state.cartItems.find(t => t.id === action.payload);
            item.qty = item.qty - 1;
        },
        deleteItem: (state, action) => {
            state.cartItems = state.cartItems.filter(t => t._id != action.payload)
        },
    }
}

)
export default cartSlice.reducer
export const { addItem, deleteItem,saveShippingAddress,savePaymentMethod ,clearCart} = cartSlice.actions 
