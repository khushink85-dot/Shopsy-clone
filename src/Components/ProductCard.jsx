import "./ProductCard.css";


const ProductCard = ({ products }) => {
  return (
    <div className="product-container">

      {products.length > 0 ? (
        products.map((item, index) => (
          <div className="product-card" key={item.id || index}>

            <img
              src={item.img}
              alt={item.title}
            />

            <h3>{item.title}</h3>

            <p>⭐ {item.star}</p>

            <p>{item.reviews}</p>

            <del>₹{item.prevPrice}</del>

            <h4>₹{item.newPrice}</h4>

          </div>
        ))
      ) : (
        <h2>Product Not Found!</h2>
      )}

    </div>
  );
};

export default ProductCard;