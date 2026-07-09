import "./Product.css";
import Price from "./Price.jsx";

function Product({title, description, indx}){
    // console.log(props);
    let oldPrices = ["8,999", "7,888", "6,555", "9,999"];
    let newPrices = ["3,999", "4,999", "2,999", "1,999"];

        return (
    <div className = "Product">
    <h3>{title}</h3>
    <p>{description[indx]}</p>
  <Price oldprice = {oldPrices[indx]} newprice = {newPrices[indx]} />
    
   </div>
        
    )
    
  
  
}

export default Product;