
function Cart({ cartItems, onIncrement, onDecrement, onRemove }) {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  return (
    <div className="bg-white rounded-[28px] p-6 border border-gray-100 shadow-md sticky top-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-black text-slate-900">Cart</h2>
        <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-bold">
          {totalItems} items
        </span>
      </div>
      {cartItems.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-400 font-medium">Your cart is empty</p>
        </div>
      ) : (
        <div>
          <div className="space-y-6 max-h-[400px] overflow-y-auto pr-1">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 items-center">
                <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-2xl shrink-0" />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 leading-tight">{item.name}</h4>
                      <span className="text-emerald-600 text-xs font-bold block mt-0.5">${item.price.toLocaleString()}</span>
                    </div>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="text-red-500 hover:text-red-600 text-xs font-bold transition-colors">
                      Remove
                    </button>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <div className="flex items-center gap-3 bg-gray-100 px-3 py-1 rounded-full">
                      <button 
                        onClick={() => onDecrement(item.id)} 
                        className="text-gray-600 hover:text-black font-extrabold text-sm px-1">
                        -
                      </button>
                      <span className="text-sm font-black text-slate-800 w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => onIncrement(item.id)} 
                        className="text-gray-600 hover:text-black font-extrabold text-sm px-1">
                        +
                      </button>
                    </div>
                    <span className="font-bold text-sm text-slate-900">
                      ${(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <hr className="border-gray-100 my-5" />
          <div className="flex justify-between items-center mb-6">
            <span className="font-bold text-gray-800">Total</span>
            <span className="font-black text-xl text-slate-900">${totalPrice.toLocaleString()}</span>
          </div>
          <button className="w-full bg-orange-500 hover:bg-orange-600 active:scale-[0.98] text-white font-bold py-4 rounded-2xl shadow-lg shadow-orange-500/20 transition-all duration-150">
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;