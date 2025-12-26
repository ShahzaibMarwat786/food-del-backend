import mongoose from 'mongoose'

export const connectDB = async ()=>{

    await mongoose.connect('mongodb+srv://shahzaibmarwat:marwat123@cluster0.6yyftjb.mongodb.net/food-del-frondend')
    .then(()=>console.log("DB connected"))
    .catch(err=> console.error("DB not connected"))
}