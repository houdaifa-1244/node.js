const express = require("express")
const app = express()
const port = 8000


app.use(express.json())



const student =[
    {id:1, name:"houdaifa", note:15},
    {id:2, name:"ali", note:16},
    {id:3, name:"karim", note:18},
    {id:4, name:"sara", note:12},
    {id:5, name:"reem", note:17},
]

app.get('/',(req,res) =>{
    res.send(student)
})

//Read Data 
app.get('/:studentId', (req, res) =>{
    const {studentId} = req.params
    const backStudents = student.find(item => item.id === Number(studentId))
    // res.send(backStudents)
    res.status(200).json({
        message: "found students",
        data: backStudents
    })
})

// Delete Data 
app.delete('/:studentId',(req, res) =>{
    const {studentId} = req.params
    const backStudents = student.find(item => item.id === Number(studentId))

    if(!backStudents){
        res.status(500).json({
            massege: `Students with this ID ${studentId} not Found!`
        })
    }else{
        const deleteStudents = student.filter(item => item.id !== Number(studentId))
        if(deleteStudents){
            res.status(200).json({
            data: deleteStudents
        })

        }

        
    }
})


// Creation Data
app.post('/creat', (req, res) =>{
    const {newStudent} = req.body
    newStudent = {
        id: student.length + 1, 
        ...newStudent 
    }
    student.push(newStudent)
    console.log(student);
    
    
})
  
// Update Student by ID
app.put('/update/:studentId', (req, res) =>{
    const {studentId} = req.params
    if(studentId){
        let foundStudent =student.find(item => item.id === Number(studentId))
        const index = student.indexOf(foundStudent)
        student[index] = {
            ...foundStudent,
            note : foundStudent.note + 1
        }
        res.json({
            updateStudent : student,
            newUpdateStudent : student[index]
    })
        
         
    } 
})


app.listen(port, () =>{
    console.log(`app is running at : http://localhost:${port}`)
})