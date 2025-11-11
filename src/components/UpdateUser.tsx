import { Button, Dialog, DialogActions, DialogContent, DialogContentText } from '@mui/material'
import React from 'react'


interface updateUser {
    openEdit: boolean;
    handleUpdate: ()=> void;
    setOpenEdit: React.Dispatch<React.SetStateAction<boolean>>
}

const UpdateUser : React.FC<updateUser> = ({openEdit, handleUpdate, setOpenEdit}) => {
  return (
    <>
       <Dialog open={openEdit}>
           <DialogContent>
             <DialogContentText>
               Are you sure to update?
             </DialogContentText>
           </DialogContent>
           <DialogActions>
             <Button onClick={handleUpdate}>Yes</Button>
             <Button onClick={()=>setOpenEdit(false)}>No</Button>
           </DialogActions>
         </Dialog>
    </>
  )
}

export default UpdateUser
