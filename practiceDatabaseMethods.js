const mongoose =require('mongoose')
const Recipe = require('./model/Recipe')

const newRecipe = {
 name: "Um Ali",
 instructions: "bake at 180C",
 prepTime: 120,
 difficulty: "Medium"
}


async function connectToDB(){ //connection to the database
    try{
        await mongoose.connect('mongodb://localhost:27017/recipesDB') // <----- PUT YOUR DATABASE CONNECTION STRING HERE
        console.log("Connected to Database")
    }
    catch(error){
        console.log("Error Occured",error)
    }
}


connectToDB() // connect to database



async function createRecipe(){
    try{
         await Recipe.create(newRecipe)
          console.log(newRecipe)
    } catch(err){console.log("Failed to create recipe. ", err)}
   
}

createRecipe()
async function getAllRecipes(){
    const allRecipes = await Recipe.find()
    console.log(allRecipes)
}

async function getRecipeById(id){
    const found = await Recipe.findById(id)
    try{console.log(found)} catch(err){console.log("No recipe with this ID exists.")}
}



async function updateRecipe(recipeId, newRecipeData){
try{
    const updateRecipe=await Recipe.findByIdUpdate(recipeId,newRecipeData,{new:true})
}catch(err){console.log('failed to updated recipe')}
}

async function deleteRecipe(recipeId){
    try{

    }catch(err){console.log('recipe cannot deleted')}
    await Recipe.findByIdAndDelete(recipeId)
    console.log('succsuful deleted ')

}