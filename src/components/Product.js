import one from "../images/one.jpg"
import two from "../images/two.jpg"
import three from "../images/three.jpg"

var Product = ()=> {

    return (
        <div>
        <div className="products">
            
            <div className="box">
        
                        <img src={one} alt="image-one"/>
                        <p>Fogg Wood Extreme, Eau De Parfum, Long-lasting Perfume, 100ml</p>    
            </div>
                  
            <div className="box">
                <img src={two}alt="villain"></img>
                <p>Fogg Wood Extreme, Eau De Parfum, Long-lasting Perfume, 100ml</p> 
            </div>
            <div className="box">
                <img src={three} alt="Designs Club"></img>
                <p>Designer Club-Be Spoke by Perfume Lounge Men's Perfume | Premium Long Lasting Perfume</p>
            </div>
            </div>
            </div>

    );
};
export default Product