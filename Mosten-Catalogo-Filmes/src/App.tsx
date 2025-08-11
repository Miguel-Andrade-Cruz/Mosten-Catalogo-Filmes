import data from "./data/db.json"
import axios from "axios"
import { useCallback, useState } from "react"
import { useEffect } from "react"
import Typography from "@mui/material/Typography"

import CountUpChart from "./components/CountUpChart"
import ViewCard from "./components/ViewCard"
import ItemForm from "./components/ItemForm"

function App() {
  const [contents, setContents] = useState();
  
  const updateContents = useCallback(() => {
    axios.get('...')
      .then(response => setContents(response.data))
    return;
  }, [])
  
  
  
  
  
  useEffect(() => {
    updateContents();
  }, [contents, updateContents]);
  
  const listContents = data.contents.map(content => 
    <ViewCard
    title={content.title}
    genre={content.genre}
    description={content.description}
    imageURL={content.imageURL}
    />
  );
  
  return (
    <>
      <Typography variant="h1">
        Este é o catálogo de filmes
      </Typography>
  
      <CountUpChart />
    
      {listContents}
      
      
      <Typography variant="h2">
        Adicione o seu!
      </Typography>
      
      
      <ItemForm onNewItem={updateContents} />
    </>
  )
}

export default App
