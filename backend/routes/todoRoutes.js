const express = require("express")
const router = express.Router()

const Todo = require("../models/Todo")


router.get("/",async (req,res)=>{
    const todos = await Todo.find()
    res.json(todos)
})


router.post("/",async(req,res)=>{
    const newtodos = new Todo({
        text:req.body.text
    })

    const savedTodo = await newtodos.save();
    res.json(savedTodo);
})


module.exports = router;