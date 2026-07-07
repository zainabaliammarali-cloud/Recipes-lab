const mongoose = require('mongoose')

const RecipeSchema=new mongoose.Schema({
    name:{
        type:String,
        require:true,
        minLength: 3,
        maxLength: 100
        
    },
    instructions:{
        type:String
    },
    prepTime:{
        type:Number,
        min: 5,
         max :500,
          require:true

    },
    difficulty:{
        type:String,
        enum:['Easy', 'Medium', 'Hard']
    },
   
},{timestamps:true})

//model: 
const Recipe =mongoose.model('Recipe',RecipeSchema)

module.exports = Recipe