function ProductCard({ car, onAdd }) {
  return (
    <div className="bg-white rounded-3xl p-4 border border-gray-100 shadow-sm relative flex flex-col h-full">
      {car.popular && (
        <span className="absolute top-6 left-6 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10 tracking-wide">
          POPULAR
        </span>
      )}
      <div className="w-full h-48 rounded-2xl overflow-hidden mb-4">
        <img src={car.image} alt={car.name} className="w-full h-full object-cover" />
      </div>
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-bold text-gray-900">{car.name}</h3>
        <span className="text-emerald-600 font-bold bg-emerald-50 px-3 py-1 rounded-xl text-sm">
          ${car.price.toLocaleString()}
        </span>
      </div>
      <p className="text-gray-500 text-sm mb-4 flex-grow">{car.description}</p>
      <div className="flex justify-between items-center mt-auto">
        <div className="flex items-center gap-1 text-sm font-semibold text-amber-500">
          <span>⭐ {car.rating}</span>
          <span className="text-gray-400 font-normal">({car.deliveryTime})</span>
        </div>
        <button 
          onClick={() => onAdd(car)}
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-5 py-2 rounded-full shadow-sm transition-colors duration-200"
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default ProductCard;