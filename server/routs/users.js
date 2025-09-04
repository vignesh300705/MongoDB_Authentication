const router = require('express').Router()
const bcrypt = require('bcrypt');
const {User,registerSchema} = require('../model/user')

router.post('/' ,async(req,res) =>{
    //1.Validate input
    const{error,value} = registerSchema.validate(req.body);
    if(error)
        return res.status(400).send(error.details[0].message);

    //2.Check if Email Already Exits
    const exists = await User.findOne({email:value.email.toLowerCase()});

    if(exists) return res.status(409).send('User With this emaill already exists')

    //hash the Password
    const saltRounds = Number(process.env.SALT_ROUNDS) || 10
    const passwordHash = await bcrypt.hash(value.password, saltRounds)

    //Create User
    const user = await User.create({
        firstName:value.firstName,
        lastName:value.lastName,
        email:value.email.toLowerCase(),
        passwordHash
    })

    //return basic info
    res.status(201).send({
        id:user._id,
        firstName:user.firstName,
        lastName:user.lastName,
        email:user.email,
    });
})

module.exports = router;
