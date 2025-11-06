const { required } = require("joi");
const {Schema,model} = require("mongoose");

const userSchema = new Schema({
    username:{
        type:String,
        required:[true,'Username  is required '],
        trim:true,
        toLowerCase:true
    },
    first_name:{
        type:String,
        required:[true,'First name is required '],
        minLength:[3,"First name minLength length 3"],
        trim :true
    },
    last_name:{
        type:String,
        required:[true,'Last name is required '],
        minLength:[3,"Last name minLength length 3"],
        trim :true
    },
    age:{
        type:Number,
        required:[true,'Age is required']
    },
    email:{
        type:String,
        trim:true,
        required:[true,'Email is required'],
        unqiue:[true,'Email already exists'],
        toLowerCase:true
    },
    gender:{
        type:String,
        required:[true,'Gender is required'],
        enum:{
            values:["male","female"],
            message:'Gender is invalid'
        },
        trim:true,
        toLowerCase:true
    },
    password:{
        type:String,
        required:[true,'Password is required'],
        minLength:[3,'Password minimum length 3'],
        maxlength:[15,'Password maximum length 15'],
        trim:true
    }
},{
    versionKey:false,
    timestamps:true
});

module.exports = model("users",userSchema);