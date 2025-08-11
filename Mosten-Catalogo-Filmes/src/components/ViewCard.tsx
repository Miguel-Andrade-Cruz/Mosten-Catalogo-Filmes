import { useEffect } from 'react';

import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';

import _CardContent from '../interfaces/CardContent';
function ViewCard(content: _CardContent) {
  
  
  return (
    <Card sx={{ maxWidth: 345, height: 300 }}>
      <CardMedia
      sx={{ height: 100 }}
      image="..."
      title={content.imageURL}
      />
      
      <CardContent>
        <Typography variant='h3' gutterBottom>
          {content.title} -- {content.genre}
        </Typography>
        
        <Typography variant='body1' gutterBottom>
          {content.description}
        </Typography>
        
      </CardContent>
      
      {/*TODO:  icone like */}
      <Button variant='contained' startIcon={<ThumbUpIcon />}>
        Gostei
      </Button>

      {/*TODO:  icone dislike */}
      <Button variant='contained' startIcon={<ThumbDownIcon />}>
        Não gostei
      </Button>
      
    </Card>
  );
}


export default ViewCard;