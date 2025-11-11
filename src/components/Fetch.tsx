import { Backdrop, Button, CircularProgress, Dialog, DialogContent, Pagination, Stack } from '@mui/material'
import axios from 'axios'
import { useEffect, useState, type ChangeEvent } from 'react'



interface Data{
    id: number,
    title: string,
    body: string,
    tags: string[],
    reactions:{
        likes: number,
        dislikes: number,
    },
}

const Fetch: React.FC = () => {

    const [data, setData] = useState<Data[]>([])
    const [singleData, setSingleData] = useState<Data | null>(null)
    const [open, setOpen] = useState<boolean>(false)
    const [page, setPage] = useState<number>(1)
    const [totalCount, setTotalCount] = useState<number>(0)
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [isLoadingOpen, setIsLoadingOpen] = useState<boolean>(false)


    const postPerPage = 20
  
    const fetchData = async () =>{
        setIsLoading(true)
        try {
            const passPost = (page - 1) * 20
            const response = await axios.get(`https://dummyjson.com/posts?limit=${postPerPage}&skip=${passPost}`) 
            setData(response.data.posts)
            setTotalCount(response.data.total)
        } catch (error) {
            return("error")
        }
        // setIsLoadingOpen(false)
        setIsLoading(false)
    }

    useEffect(()=>{
        fetchData()
    },[page])


    const fetchDataView = async (id:number) =>{
        try {
            const response = await axios.get(`https://dummyjson.com/posts/${id}`)
            setSingleData(response.data)
        } catch (error) {
            return("error")
        }
    }


    const handleClick = (id:number)=>{
        setSingleData(null)
        fetchDataView(id)
        setIsLoadingOpen(true)
        setOpen(true)
    }

    const handleChange = (_e:ChangeEvent<unknown>, value:number) =>{
        setIsLoadingOpen(true)
        setPage(value);
    }

    const postItem = Math.ceil(totalCount/postPerPage)

    const handleClose = () =>{ 
        setIsLoading(false)
    }



  return (
    <>

    <Backdrop
        sx={(theme) => ({ color: '#ffff', zIndex: theme.zIndex.drawer + 1 })}
        open={isLoadingOpen}
        onClick={handleClose}
      >
        <CircularProgress color="primary" />
      </Backdrop>
 
 <Dialog open={open} onClose={()=>{setOpen(false); setIsLoadingOpen(false)}}>
    {singleData?
    <DialogContent dividers >
        <h4>{singleData?.id}.{singleData?.title}</h4>
          
          
          
          <br />
          <p>{singleData?.body}</p>
          <br />
            <ul className='tags'> <span style={{fontWeight:"700", color:"#7b1fa2", fontStyle:'italic'}}>GENRE:</span>
                            <li>{singleData?.tags[0]}</li>
                            <li>{singleData?.tags[1]}</li>
                            <li>{singleData?.tags[2]}</li>
                        </ul>
                        <br />
          <ul className='tags'> <span style={{fontWeight:"700", color:"#7b1fa2", fontStyle:'italic'}}>REACTIONS:</span>
                            <li>{singleData?.reactions.likes}</li>
                            <li>{singleData?.reactions.dislikes}</li>
                        </ul>
        
        </DialogContent>
    : isLoading}
 </Dialog>



{isLoading?(
        <CircularProgress  color="primary" />
     ):
(<section className='main'> 
          {
            data.map((item,index)=>{
                return(
                    <>
                    <div className='main-div' key={index}>
                        <p>{item.id}</p><br />
                        <h4>{item.title}</h4>
                        <br />
                        <p>{(item.body).slice(0,53)}...</p>
                        <br />
                        <Button variant='contained' color='secondary' onClick={()=>handleClick(item.id)}>Read More</Button>
                    </div>
                    </>
                )
            })
          }
      </section>)
}  
      <div>
        <Stack spacing={2}>
      <Pagination 
      count={postItem}
      page={page}
      onChange={handleChange}
       
      color='primary'
      /> 
    </Stack>
      </div>
    </>
  )
}

export default Fetch
