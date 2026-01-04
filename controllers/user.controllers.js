let users = [];

exports.createUser = (req,res)=>{
    const user = req.body;
    users.push(user);

    res.json({
        message: "user created successfully ",
        users
    });
}

exports.getUsers = (req,res)=>{
    res.json(users)
}