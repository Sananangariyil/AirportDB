import  {mongoose, Schema } from "mongoose";

const airport=new Schema({
    name:{type:String,required:true},
    place:{type:String,required:true},
    date:{type:Date,required:true},
    time:{type:String,required:true},
    flight:{type:String,required:true},
    seat:{type:String,required:true}
})
const airportdata=mongoose.model('Airport',airport)
export default airportdata;