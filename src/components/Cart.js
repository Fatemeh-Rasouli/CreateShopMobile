import React from 'react';
import formatCurrency from '../until';
import toPersianNumber from './PersionNumber';

function Cart(props) {
    const { cartItems, removeProducts } = props;

    const itemPrice = cartItems.reduce((a, c) => a + c.price * c.qty, 0);
    const totalPrice = itemPrice;

    return (
        <>
            {cartItems.length === 0 ? (
                <div className="empty-price">سبد خرید خالی است</div>
            ) : (
                <div className="show-price">شما {cartItems.length} محصول در سبد خرید دارید</div>
            )}

            <div className="cart-item">
                {cartItems.map((item) => (
                        <div className="product-item" key={item.id}>
                            <div className="product-detail">
                                <img src={item.image} alt={item.title} />
                                <h2>{item.title}</h2>
                            </div>
                            <div className="product-price">
                                <div className="price">
                                    <span>{formatCurrency(item.price)}</span>
                                    <span className="qty">تعداد: {toPersianNumber(item.qty)}</span>
                                </div>
                                <div className="remove-item">
                                    <button onClick={() => removeProducts(item)}>حذف از سبد خرید</button>
                                </div>
                            </div>
                        </div>
                    
                ))}
            </div>

            <div className="total-price">
                <div className="total-text">مجموع قیمت:</div>
                <div className="text">{formatCurrency(totalPrice)}</div>
            </div>
        </>
    );
}

export default Cart;
