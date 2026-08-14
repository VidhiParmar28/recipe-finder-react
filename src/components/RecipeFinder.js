const { useState, useEffect } = require("react");

function RecipeFinder(){
const [searchTerm , setSearchTerm] = useState("");
const [recipes,SetRecipes] = useState([]);

useEffect(()=>{

 

    const getRecipe = async ()=>{
            
            let URL = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`;


       let response = await fetch(URL);
       let result = await response.json();
       console.log(result);
       SetRecipes(result.meals || []);
    };
    getRecipe();
},[searchTerm]);



    return(
<div className="recipercontainer">
<input className="searchcontainer" type="text" placeholder="Find Recipes..." value={searchTerm} onChange={(event)=>setSearchTerm(event.target.value)} />

<div className="card-container">
 {recipes.map((meal,index)=>(
    
<div className="card">
    <img key={index} src={meal.strMealThumb} alt={meal.strMeal} />
    <h3>{meal.strMeal}</h3>
    <p>Catagory:{meal.strCategory}</p>
    <p>Area:{meal.strArea}</p>
    
    </div>
 ))
 }
 </div>

</div>
    );
}



export default RecipeFinder;