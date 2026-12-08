const userModel = require("../models/user.model")
const bcryptjs = require("bcryptjs")
const jwt = require("jsonwebtoken")

/**
 * @name registerUserController 
 * @description expects username , email and password to register a user
 */
async function registerUserController(req , res){
    const {userName , email , password} = req.body

    if(!userName || !email || !password){
        return res.status(400).json({
            message : "Please provide username , email and password"
        })
    }  

    const isUserExist = await userModel.findOne({
        $or: [{userName},{email}]
    })

    if(isUserExist)
    {
        return res.status(400).json({
            message : "Account already exist with this username or email"
        })
    }

    const hash = await bcryptjs.hash( password , 10)

    const user = await userModel.create({
        userName , 
        email ,
        password : hash
    }) 

    const token = jwt.sign(
        {id:user._id , userName : user.userName},
        process.env.JWT_SECRET,
        {expiresIn : "1d"}
    )

    res.cookie("token" , token)

    res.status(201).json({
        message : "user created ",
        user : {
            id : user._id,
            userName : user.userName,
            email : user.email
        }
    })
}

/**
 * @name loginUserController
 * @description login a user 
 */
async function loginUserController(req , res) {

    const { email , password } = req.body

    if(!email || !password){
        return res.status(400).json({
            message : "please provide email and password"
        })
    }

    const user = await userModel.findOne({email})

    if(!user)
    {
        return res.status(400).json({
            message : "invalid email or password"
        })
    }

    const isValidPassword = await bcryptjs.compare(password , user.password) 

    if(!isValidPassword)
    {
        return res.status(400).json({
            message : "password invalid"
        })
    }

    const token = jwt.sign(
        { id:user._id , userName:user.userName},
        process.env.JWT_SECRET,
        {expiresIn : "1d"}
    )

    res.cookie("token" , token)

    res.status(200).json({
        message : "user logged in successfully",
        user:{
            id:user._id,
            userName : user.userName ,
            email : user.email
        }
    })
    
}


module.exports= {registerUserController , loginUserController}