export const MAX_QTY = 10;

export function cartReducer(state, action) {
    switch (action.type) {
        case 'ADD': {
            const addQty = action.qty ?? 1;
            const ExistingProduct = state.find((item) => item.id == action.product.id);
            if (ExistingProduct) {
                return state.map((item) => {
                    return item.id == action.product.id ? { ...item, qty: Math.min(item.qty + addQty, MAX_QTY) } : item
                })
            }
            return [...state, { ...action.product, qty: Math.min(addQty, MAX_QTY) }];
        }
        
        case 'INCREASE':
            return state.map((item) => item.id === action.id ? { ...item, qty: Math.min(item.qty + 1, MAX_QTY) } : item);

        case 'DECREASE': 
            return state.map((item) =>
                item.id === action.id ? { ...item, qty: item.qty - 1 } : item
            ).filter((item) => item.qty > 0);

        case 'REMOVE':
            return state.filter((item) => item.id !== action.id);

        case 'CLEAR':
            return [];

        case 'SETQTY':{
            const newQty = Math.floor(Number(action.qty));

            if(action.qty === '' || Number.isNaN(newQty)){
                return state;
            }

            const safeQty = Math.min(Math.max(newQty, 1), MAX_QTY);
            return state.map((item)=> {
                return item.id == action.id ? { ...item, qty: safeQty } : item;
            });
        }

        default:
            throw new Error(`অজানা action: ${action.type}`);;
    }
}