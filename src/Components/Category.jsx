import { useState } from "react";
import { Link } from "react-router-dom";
import "./Category.css";
const Categories = [
  {
    name: "Women Clothing",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoUkmNOzABNJ6SU4RPLKg71kVb1oBdWN89VImmdlRI0-25ajPb5wmlAnwL&s=10",
    subCategories: [
      { title: "Ethnic wear", items: ["Sarees", "Kurtis", "Lehenga", "Blouse", "Salwar Suits", "Dupatta"] },
      { title: "Western wear", items: ["Tops", "Dresses", "Skirts", "Jeans", "Trousers", "Jackets"] },
      { title: "Winter Wear", items: ["Sweaters", "Jackets", "Coats", "Shawls", "Scarves", "Gloves"] },
    ]
  },
  {
    name: "Men Clothing",
    image: "https://plus.unsplash.com/premium_photo-1669688174622-0393f5c6baa2?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    column: ["Shirt", "T-Shirt", "Trousers", "Jacket", "Cargopent", "Shervani", " Jeans"]
  },
  {
    name: "Kids Clothing",
    image: "https://i.pinimg.com/originals/f6/88/66/f6886620fb0e26086caabce938e3e724.jpg",
  },
  {
    name :"Footwear",
    image:"https://tiimg.tistatic.com/fp/1/007/608/fine-finish-men-s-casual-wear-comfortable-long-durable-synthetic-leather-shoes-874.jpg",

  },
  {
    name:"Beauty Wellness && More",
    image:"https://www.vatsalyatrustmumbai.org/Encyc/2022/7/11/beauty-1-image_202207111617479556_H@@IGHT_350_W@@IDTH_894.jfif",
  },
  {
    name:"Accessories & More",
    image :"https://m.media-amazon.com/images/I/71rttfVL7EL._AC_UF350,350_QL80_.jpg",
  },
  {
    name:"Home Decor",
    image:"https://assets.architecturaldigest.in/photos/62026064b5d9eefa7e4e2ddf/4:3/w_1439,h_1079,c_limit/How%20to%20furnish%20your%20home%20on%20a%20budget.jpg",
  },
  {
    name:"Home finishing",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl3Kn3MNW1KyzyKCnSohOcGdf5YxBwJTA5C61SwBwthA&s=10",
  },
  {
    name:"Kitchen & Dining",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-AqT65ay6BQF0zFVL7dtrxsLAUvImgYOdEXd03RdcQg&s=10",
  },
  
];


const Category = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  return (
    <div className="category-bar" style={{ position: "relative", display: "flex", gap: "30px", overflow: "visible" }} >
      {Categories.map((cat, index) => {
        <div key={index}
          className="category-item"
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}>
          <img src={cat.image} alt={cat.name} className="circle-img" />
          <p>{cat.name}</p>
          {hoveredIndex === index && cat.subCategories && (
            <div className="mega-menu" style={{                position: "absolute",
                left: 0,
                top: "100%",
                backgroundColor: "black",
                display: "flex",
                gap: "40px",
                padding: "20px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                borderRadius: "8px",
                zIndex: 1000,
                minWidth: "450px",
                textAlign: "left",
}}>
              {cat.subCategories.map((sub, idx) => (
                <div kay={idx} style={{ marginRight: "40px" }}>
                  <h4>{sub.title}</h4>
                  {sub.items.map((item, i) => (
                    <div key={i}>
                      <Link to={`/products/{$item.toLowerCase()}`}>{item}</Link>
                    </div>
                  ))}

                </div>
              ))} </div>
          )}
        </div>

      }
      )}
      <div className="category-container">
        {Categories.map((item, index) => (
          <div className="category-item" key={index}>

            <img
              src={item.image}
              alt={item.name}
              className="category-img"
            />

            <div className="category-name">
              <span>{item.name}</span>
              <span className="arrow"></span>
            </div>

          </div>
        ))}
        <div>

        </div>
      </div>
    </div>

  )
}

export default Category
