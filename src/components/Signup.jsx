import { Box, Button, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'

const Signup = () => {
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
        <Typography variant='h4' gutterBottom>Signup Form</Typography>  
        <TextField 
        fullWidth
        label='Fullname'
        variant='outlined'
        margin='normal'
        name='fname'
        
        onChange={inpuHandler}>
        </TextField>

        <TextField 
        fullWidth
        label='Email'
        variant='outlined'
        margin='normal'
        name='ename'
       
        onChange={inpuHandler}
        >
        </TextField>

        <TextField 
        fullWidth
        label='Password'
        variant='outlined'
        margin='normal'
        name='password'
       
        onChange={inpuHandler}>
        </TextField>
        <Button  
        fullWidth 
        variant="contained"
        color='primary'>
        Sign Up
        </Button><br /><br />
      </Box>
    </div>
  )
}

export default Signup
