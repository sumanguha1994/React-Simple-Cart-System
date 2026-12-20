import { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { MAX_QTY } from '../context/cartReducer.js';
import QtyInput from './QtyInput.jsx';

function AddToCartBox({ product }){
    const { addToCart, getQty } = useCart();
    const [ pickQty, setpickQty ] = useState(1);

    const inCart = getQty(product.id);
    const canAdd = MAX_QTY - inCart;

    function changePickQty(value){
        const pickupValue = Math.floor(Number(value));
        if(value === '' || Number.isNaN(pickupValue)){
            return;
        }

        setpickQty(Math.min(Math.max(pickupValue, 1), canAdd));
    }

    function handleAdd(){
        addToCart(product, pickQty);
        setpickQty(1);
    }

    if (canAdd == 0) {
        return <p className="limit-msg">✓ সর্বোচ্চ {MAX_QTY}টি Cart-এ আছে</p>;
    }

    return (
        <div className="details-actions">
        <div className="qty">
            <button onClick={() => changePickQty(pickQty - 1)}>−</button>
            <QtyInput key={pickQty} qty={pickQty} onCommit={changePickQty} />
            <button onClick={() => changePickQty(pickQty + 1)}>+</button>
        </div>

        <button onClick={handleAdd}>
            {inCart > 0
            ? `আরও ${pickQty}টি যোগ করো (Cart-এ আছে ${inCart})`
            : `Cart-এ যোগ করো (${pickQty})`}
        </button>
        </div>
    );
}

export default AddToCartBox;