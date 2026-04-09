const express = require("express");

const server = express();

//middleware Application
server.use(express.static('public'));

const auth =(req, res, next)=>{
    console.log(req.query);
        if(req.query.password == '123'){
            next(); 
        }else{
            res.sendStatus(401);
        }
}

// server.use(auth);


// server.get('/',auth, (req, res)=>{

//     res.json({"Name": "Naam to suna hi hoga"})

// })

server.post('/', (req, res)=>{

    res.json({"Name": "Gaurav Raj"})

})

server.listen(9000, ()=>{
    console.log("Server running");
    
})