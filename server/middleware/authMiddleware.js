import jwt from 'jsonwebtoken'

const authMiddleware = (req, res, next) => {
    try{
        //get authorization from req
    const authHeader = req.headers.authorization

    //check if not exist
    if(!authHeader){
        return res.status(401).json({
            message: 'Unauthorized'
        })
    }

    //extract token as full token is 'Bearer 24234&2...'
    const token = authHeader.split(' ')[1]

    //verify jwt
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    //add user to the incoming req and pass it so routes can see what user needs todos
    //Remember jwt.verify returns decoded payload (in this case userId:currUser._id)
    req.user = decoded

    next()
    }
    catch(err){
        console.log(err.message)
        res.status(500).json({
            message:'unable to verify'
        })
    }
    
}

export default authMiddleware