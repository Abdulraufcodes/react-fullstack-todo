import express from 'express'
import { User } from '../models/user.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const router = express.Router()

router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body

        const existingUser = await User.findOne({ email: email })

        if (existingUser) {
            return res.status(409).json({
                message: 'User already exists'
            })
        }

        //hash passwordd
        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        })

        //jwt is created just after user is created
        const token = jwt.sign(
            {userId:user._id},
            process.env.JWT_SECRET,
            {expiresIn: '7d'}
        )

        return res.status(201).json({
            message: 'User successfully created',
            token : token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })
    }
    catch (err) {
        console.log(err.message)
        res.status(500).json({
            message:'Internal server error'
        })
    }

})

router.post('/login', async (req, res) => {
    try{
    const {email, password} = req.body

    const currUser = await User.findOne({email})
    
    if(!currUser){
        return res.status(401).json({
            message: 'invalid email or password'
        })
    }

    const isMatch = await bcrypt.compare(password, currUser.password)

    if(!isMatch){
        return res.status(401).json({
            message: 'invalid email or password'
        })
    }

    const token = jwt.sign(
        {userId:currUser._id},
        process.env.JWT_SECRET,
        {expiresIn: '7d'}
    )

    res.status(200).json({
        message:'Successfully logged in',
        token,
        user:{
            id:currUser._id,
            name: currUser.name,
            email:currUser.email
        }
    })
}
catch(err){
    console.log(err.message)
    return res.status(500).json({
        message:"Internal Server error"
    })
}
})

export default router
