import { Box, Button, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'

const Employeef = () => {
     var[input,setInput] =useState({})
        const inpuHandler =(e)=>{
            // console.log(e.target.value);
            setInput({...input,[e.target.name]:e.target.value})
            console.log(input)
        }
  return (
    <div>
      <Box
        sx={{
            padding:2,
            backgroundColor:"White",
            boarderRadius:2,
            marginTop:5,
            boxShadow:3
        }}>
        <Typography variant='h4' gutterBottom>Employee Form</Typography>  
        <TextField
        fullWidth
        label='FieldName'
        variant='outlined'
        margin='normal'
        name='fname'
        
        onChange={inpuHandler}>
        </TextField>

        <TextField 
        fullWidth
        label='Designation'
        variant='outlined'
        margin='normal'
        name='dname'
       
        onChange={inpuHandler}
        >
        </TextField>

        <TextField 
        fullWidth
        label='Location'
        variant='outlined'
        margin='normal'
        name='lname'
       
        onChange={inpuHandler}>
        </TextField>

        <TextField 
        fullWidth
        label='Salary'
        variant='outlined'
        margin='normal'
        name='sname'
       
        onChange={inpuHandler}>
        </TextField>
        <Button  
        fullWidth 
        variant="contained"
        color='primary'>
        Submit
        </Button><br /><br />
      </Box>
    </div>
  )
}

export default Employeef
