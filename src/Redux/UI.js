import React from 'react'

const UI = () => {
    const product = [
        { id: 1, productname: "Car", price: 100000 },
        { id: 2, productname: "Bike", price: 20000 },
        { id: 3, productname: "Cycle", price: 10000 }
    ];
    return (
        <div>
            <button>Add to Cart</button>
            <ol>
                {product.map((value) => (
                    <li key={value.id}>
                        {value.productname} - ₹{value.price}
                    </li>
                ))}
            </ol>
        </div>
    );
}

export default UI;
