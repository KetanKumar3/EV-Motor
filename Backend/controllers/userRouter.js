const express = require('express')
const router = express.Router()
const user = require('../model/userSchema')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const verifyToken = (req,res,next) => {
      const accessToken = req.cookies.evmotor_token

      if(!accessToken){
        return res.json({msg:"unauthorized no token is available"})
      }

      try{
        const decoded = jwt.verify(accessToken,process.env.JWT_SECRET)
        req.users = decoded
        next()
      }catch(err){
        console.log(err)
      }
}


router.post('/sign-up',async (req,res)=>{
    console.log(req.body)

    const {fullname,email,password} = req.body

    const userExist = await user.findOne({email})

    if(userExist){
        return res.json({msg:"user is already exist"})
    }

    const hashPassword = await bcrypt.hash(password,10)

    const userCreated = await user.create({
        fullname:fullname,
        email:email,
        password:hashPassword
    })

    if(userCreated){
        console.log("backend user creation success")
        const token = jwt.sign({userId:userCreated._id},process.env.JWT_SECRET,{expiresIn:'1h'})
        console.log("token",token)
        res.cookie("evmotor_token",token)
        return res.json({msg:"user is created successfully!!"})
    }
})

router.post('/login',async (req,res)=>{
    console.log(req.body)

    const {email,password} = req.body

    const userExist = await user.findOne({email})

    if(!userExist){
        return res.json({msg:"please sign-up first!!"})
    }

    const hashPassword = await bcrypt.compare(password,userExist.password)

    if(userExist && hashPassword){
        console.log("backend user login success")
        const token = jwt.sign({userId:userExist._id},process.env.JWT_SECRET,{expiresIn:'1h'})
        console.log("token",token)
        res.cookie("evmotor_token",token)
        return res.json({msg:"user is loggedin successfully!!"})
    }

})

router.get('/feature',verifyToken,async (req,res)=>{
    console.log('accessing',req.users.userId)

    const userFind = await user.findOne({_id:req.users.userId})

    console.log(userFind.fullname)

    return res.json({msg:"you can access everything.",userfind:userFind.fullname})
})

router.post('/logout', (req, res) => {
  try {
    res.clearCookie("evmotor_token", {
      httpOnly: true,
      secure: false, 
      sameSite: "lax"
    });
    return res.status(200).json({ msg: "User logout successfully!" });
  } catch (error) {
    console.log("Logout error:", error);
    return res.status(500).json({ msg: "Something went wrong!" });
  }
});

module.exports = router