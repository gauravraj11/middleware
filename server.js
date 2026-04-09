const express = require("express");
const morgan = require("morgan");
const server = express();

//middleware Application
server.use(morgan('combined'));
server.use(morgan('dev'));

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
//     res.json({"Name": "middleware"})
// })

server.post('/', (req, res)=>{
    res.json({"Name": "Gaurav Raj"})
})

server.listen(9000, ()=>{
    console.log("Server running");
    
})