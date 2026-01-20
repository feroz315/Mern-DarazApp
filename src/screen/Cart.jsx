import { Box, Grid } from '@mui/material';
import React from 'react'
import {  useSelector } from 'react-redux';
import ProductCards from '../components/Cards';
import Navbar from '../components/Navbar';



const Cart = () => {
const { addtocard } = useSelector((state) => state.AddtoCardReducer)
console.log("add", addtocard )


  return (
    <>
    <Navbar />

  <Box mt={"20px"}>
    <Grid container>
    {addtocard.map((product,index) => {
        return(
            <Grid item lg={3}>
             <ProductCards 
             image={product.image}
             title={product.title}
             desc={product.description}
             product={product}            
             />   
            </Grid>
        )
    })
 
 }   
    
     </Grid> 
    </Box>
 </>

  )
}

export default Cart