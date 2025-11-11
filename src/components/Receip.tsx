import { Backdrop, Box, Button, Card, CardActionArea, CardContent, CardMedia, CircularProgress, Dialog, DialogContent, DialogContentText, Pagination, PaginationItem, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState, type ChangeEvent } from 'react'


interface Data {
    id: number,
    name: string,
    image: string,
    ingredients: string[],
    instructions: string[],
    rating:number,
    cuisine: string,
}

const Receip = () => {

    const [data, setData] = useState<Omit<Data [], 'id'>>([])
    const [page, setPage] = useState<number>(1)
    const [totalPage, setTotalPage] = useState<number>(0)
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [openLoader, setOpenLoader] = useState<boolean>(false)
    const [open,setOpen] = useState<boolean>(false)
    const [showData, setShowData] = useState<Data | null>(null)


    const limitPerPage = 8
    const skipPerPage = (page - 1) * 8

    const fetchData = async()=>{
        setIsLoading(true)
        try {
            const response = await axios.get(`https://dummyjson.com/recipes?limit=${limitPerPage}&skip=${skipPerPage}`)
            setData(response.data.recipes)

            setTotalPage(response.data.total)
        } catch (error) {
            return "error"
        }
        setIsLoading(false) 
    }

    
    useEffect(()=>{
        fetchData()
        
        
    },[page])

    const singleFetchData = async(id:number)=>{
        try {
        
            const response = await axios.get(`https://dummyjson.com/recipes/${id}`)
           setShowData(response.data)
            
        } catch (error) {
            return "error"
        }
    }
    
    

    const handleChange = (_e:ChangeEvent<unknown> ,value:number) => {
        setOpenLoader(true)
        setPage(value)
        
    }
    const handleClick = (id:number) =>{
        setShowData(null)
        singleFetchData(id)
        // setIsLoading(false)
        setOpenLoader(true)
        setOpen(true)
    }

    const post = Math.ceil(totalPage/limitPerPage)

  return (
    <>
<Dialog  open={open} onClick={()=>{setOpen(false);setOpenLoader(false)}} fullWidth>
    {showData?(<DialogContentText>
            <section className='showrecipe'> 
                    <div className='showrecipemain'>
                        <img  src={showData?.image} alt="" />
                        <h3>{showData?.name}</h3>
                    </div>
                    <div className='rating'>
                        <p>Rating: {showData?.rating}</p>
                        <p>Cuisine: {showData?.cuisine}</p>
                    </div>
   
            <TableContainer component={Paper}>
  <Table aria-label="customized table" className="recipe-table">
  <TableHead>
    <TableRow>
      <TableCell align="center">
        <h2>Ingredients</h2>
      </TableCell>
      <TableCell align="center">
        <h2>Instructions</h2>
      </TableCell>
    </TableRow>
  </TableHead>

  <TableBody>
    <TableRow>
      <TableCell className="ingredients">
        <ul>
          {showData?.ingredients?.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </TableCell>

      <TableCell className="instructions">
        <ol>
          {showData?.instructions?.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </TableCell>
    </TableRow>
  </TableBody>
</Table>
    </TableContainer>
          
        
      </section>
          </DialogContentText>):isLoading}
          

      </Dialog>
    

<Backdrop
        sx={(theme) => ({ color: '#black', zIndex: theme.zIndex.drawer + 1 })}
        open={openLoader} 
      >
        <CircularProgress color="primary" />
      </Backdrop>

    <h1 className='heading'>LIST OF RECIPES</h1>
    {isLoading?(<CircularProgress color="primary" />):(<section className='recipe'> 
          {
            data.map((item,index)=>{
                return(
                    <>
                    <div className='main-recipe' key={index}>
                        <img src={item.image} alt="" />
                        <h3>{item.name}</h3>
                        <Button variant='contained' color='secondary' onClick={()=>handleClick(item.id)}>Click Me</Button>
                    </div>
                    </>
                )
            })
          }
      </section>)}
      
 
 <section className='page'>
    <Stack spacing={2}>
      <Pagination
       count={post}
       page={page}
       onChange={handleChange}
       color='secondary'
        />
    </Stack>
 </section>
      
    </>
  )
}

export default Receip
