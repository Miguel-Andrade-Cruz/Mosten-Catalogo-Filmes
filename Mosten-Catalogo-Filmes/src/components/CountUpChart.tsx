import data from "../data/db.json"

import { useEffect, useState } from "react";

import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";

import ThumbsUpDownIcon from '@mui/icons-material/ThumbsUpDown';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import { CardContent, Typography } from "@mui/material";
import Divider from "@mui/material/Divider";

import RatingData from "../interfaces/RatingData";
function CountUpChart() {
  
  const [ratingData, setRatingData] = useState<RatingData>();
  
  useEffect(() => {

    fetch('...')
      .then(response => response.json())
      .then(data => setRatingData(data))
  }, []);
  
  
  return (
    
    <Card sx={{ width: '80%', height: 100 }}>
      <CardHeader>
        <ThumbsUpDownIcon fontSize='large' />
        <Typography variant="h2">
          Votos gerais
        </Typography>
      </CardHeader>
      
      <CardContent>
        <ThumbUpIcon fontSize='medium'></ThumbUpIcon>
        <Typography variant='h3'>
          {data.ratingData.likes}
        </Typography>
        
        <Divider orientation="vertical"></Divider>
        
        <ThumbDownIcon fontSize='medium'></ThumbDownIcon>
        <Typography variant='h3'>
          {data.ratingData.dislikes}
        </Typography>
      </CardContent>
    </Card>
  )
}

export default CountUpChart;