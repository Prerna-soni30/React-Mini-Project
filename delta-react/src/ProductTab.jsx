import Product from "./Product.jsx";
import "./Product.css";

//props are the information tha we passes in the jsx file.
//passing arrays to props.
//rendering arrays


function ProductTab(){
    let style = {
        display : "flex",
        flexWrap : "wrap",
        justifyContent : "center",
        alignItems : "center"

    }
let description = ["titan full working", "fast flexible keyboard", "onetime buy and save untimately", "fast speed disele car"];
    
    return (
       
        <div style= {style}>
         
        <Product title= "watch"  indx = "0" description={description}/>
          <Product title = "zebronics"  indx = "1" description={description} />
            <Product  title = "cosmetics"  indx = "2" description={description}/>
              <Product title="car"  indx = "3" description={description}/>
      </div>
    )
}

export default ProductTab;