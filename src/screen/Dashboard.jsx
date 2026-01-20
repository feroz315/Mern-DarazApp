import React,{ useEffect } from 'react'
import { useDispatch,useSelector } from 'react-redux';
import { fetchProduct } from '../redux/ProductSlice';
import Navbar from '../components/Navbar';
import ProductCards from '../components/Cards';
import { Box, Grid } from '@mui/material';



const Dashboard = () => {
  const dispatch = useDispatch();
  const { isLoading , product } = useSelector((state) => state.productReducer);
  console.log("data",product );


useEffect(() => {
  dispatch(fetchProduct())
},[])


  return isLoading ? ( 
    <h1>Loading...</h1>
     ) : (
      <div>
          <Navbar />
<Box mt={"20px"}>
  <Grid container>
      {product.map((item,index) => {
        return (
         <Grid item lg={3}>
          <ProductCards 
          image={item.image}
          desc={item.description}
          title={item.title}
          product={product}
          
          />
         </Grid>       
        )
      })}
      </Grid>
 </Box>
        </div>

     );
 
};



export default Dashboard;