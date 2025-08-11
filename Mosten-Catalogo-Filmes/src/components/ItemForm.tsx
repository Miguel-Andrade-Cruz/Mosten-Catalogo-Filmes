import axios from "axios";
import { useState } from "react";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { Button } from "@mui/material";

import SaveIcon from '@mui/icons-material/Save';

function ItemForm(onNewItem: () => void) {

  const [formData, setFormData] = useState();
  
  function handleChange(e) {
    e.preventDefault();
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    
  }
  
  
  function handleSubmit(e) {
    e.preventDefault();
    const payload = formData;
    axios.post('...', payload);
  }
  
  
  return (
    <Paper>
      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        autoComplete="off"
      >
        
        <TextField id="title" required label="Título" variant="outlined" onChange={handleChange}></TextField>
        
        <TextField id="genre" required label='Gênero' variant="outlined" onChange={handleChange}></TextField>
        
        <TextField id="description" label="Descrição" variant="outlined" onChange={handleChange}></TextField>
        
        <TextField id="imageURL" required label="Link da imagem" variant="outlined" onChange={handleChange}></TextField>
      
        <Button onClick={onNewItem} type="submit" endIcon={<SaveIcon />}>
          Salvar
        </Button>
      </Box>
    </Paper>
  )

}


export default ItemForm;