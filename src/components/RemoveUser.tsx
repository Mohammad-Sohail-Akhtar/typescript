import { Button, Dialog, DialogActions, DialogContent, DialogContentText } from '@mui/material'
import React from 'react'

interface RemoveProps{
    openDelete: boolean,
    handleDelete: ()=> void;
    setOpenDelete: React.Dispatch<React.SetStateAction<boolean>>
}
 
const RemoveUser : React.FC<RemoveProps> = ({openDelete , handleDelete, setOpenDelete}) => {
  return (
    <>
      
      <Dialog open={openDelete}>
        <DialogContent>
          <DialogContentText>
            Are You sure you want to delete this user?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDelete}>Yes</Button>
          <Button onClick={()=>setOpenDelete(false)}>No</Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default RemoveUser
