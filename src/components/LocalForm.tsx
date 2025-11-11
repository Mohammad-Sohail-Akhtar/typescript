import { Button, Dialog, DialogContent, DialogTitle, FormControlLabel, Menu, MenuItem, Paper, Switch, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from '@mui/material'

import React, { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { FaEdit, FaEye } from 'react-icons/fa';
import { ImCross } from 'react-icons/im';
import { MdDelete } from 'react-icons/md';
import RemoveUser from './RemoveUser';
import UpdateUser from './UpdateUser';
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { BsThreeDotsVertical } from 'react-icons/bs';

interface ToggleState {
  phone: boolean;
  account: boolean;
  action: boolean;
}

interface Users {
  user_id: number,
  fullName: string,
  address: string,
  phone: string,
  account: string,
}

const LocalForm: React.FC = () => {

  const [errors, setErrors] = useState<Partial<Users>>({})
  const [anchorEl, setAnchorEl] = useState<{anchorEl: null | HTMLElement ; user_id:number | null}>({
    anchorEl: null,
    user_id: null,
  })
  const [openMenu, setOpenMenu] = useState<boolean>(false)
  const [open, setOpen] = useState<boolean>(false);
  const [openDelete, setOpenDelete] = useState<boolean>(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [openEdit, setOpenEdit] = useState<boolean>(false);
  const [user, setUser] = useState<Omit<Users, 'user_id'>>({
    fullName: "",
    address: "",
    phone: '',
    account: '',
  })
  const [userData, setUserData] = useState<Users[]>(() => {
    const allData = localStorage.getItem('formData')
    if (!allData) return [];
    try {
      const parseData = JSON.parse(allData)
      return Array.isArray(parseData) ? parseData : []
    } catch (error) {
      return []
    }
  })
  const [mode, setMode] = useState<'create' | 'view' | 'edit'>('create')
  const [toggle, setToggle] = useState<ToggleState>({
    phone: false,
    account: false,
    action: false
  })


  const handleClick = (event:React.MouseEvent<HTMLElement>, user_id:number) =>{
    // console.log(user_id)
    setAnchorEl({
      anchorEl:event.currentTarget,
      user_id: user_id
    })
    setOpenMenu(true)
  }

  const handleToggle = (method: keyof ToggleState) => {
    if (method === 'phone') {
      setToggle(prev => ({ ...prev, phone: !toggle.phone }))
    }
    if (method === 'account') {
      setToggle(prev => ({ ...prev, account: !toggle.account }))
    }
    if (method === 'action') {
      setToggle(prev => ({ ...prev, action: !toggle.action }))
    }
  }
  const handleOpenDialog = () => {
    setOpen(true)
    setMode('create')
    setUser({ fullName: "", address: "", phone: '', account: '', })
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUser((prev) => ({
      ...prev, [name]: value
    }))

  }

  const validate = () => {
    const newError: Partial<Users> = {}

    if (!user.fullName.trim())
      newError.fullName = 'Full Name is required'

    if (!user.address.trim())
      newError.address = "Address is required"

    if (!user.phone.match(/^\+977-9\d{9}$/))
      newError.phone = `Check your number`

    if (!user.account.match(/^[0-9\ ]{9,22}$/))
      newError.account = "Account must be greater than 9 and less than 22"
    setErrors(newError)

    return Object.keys(newError).length === 0;

  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (validate()) {
      // setUser({fullName:"", address: "", phone: '', account: '',})
      if (mode === 'create') {
        const uniqueId = { user_id: Date.now(), ...user }
        setUserData(prev => [...prev, uniqueId])
      }

      toast.success("User created successfully!");
      setUser({ fullName: "", address: "", phone: '', account: '', })
      setOpen(false)
      setMode('create')
    }
  }

  useEffect(() => {
    localStorage.setItem('formData', JSON.stringify(userData))
  }, [userData])

  const handleOpenDelete = (user_id: number) => {
    // console.log(anchorEl.user_id)
    setDeleteId(anchorEl.user_id)
    setOpenDelete(true)
  }

  const handleDelete = () => {
    const deleteItem = userData.filter(prev => prev.user_id !== deleteId)
    setUserData(deleteItem)
    toast.success("User deleted successfully!");
    setOpenDelete(false)
  }

  const handleView = (user_id: number) => {
    const viewUser = userData.find(prev => prev.user_id === anchorEl.user_id)
    if (viewUser) {
      setUser(viewUser)
      setOpen(true)
      setMode('view')
    }
  }

  const handleEdit = (user_id: number) => {
    const editedUser = userData.find(prev => prev.user_id === anchorEl.user_id)
    if (editedUser) {
      setUser(editedUser)
      setOpen(true)
      setMode('edit')
    }
  }

  const handleUpdateEdit = () => {
    if (validate())
      setOpenEdit(true)
  }

  const handleUpdate = () => {
    const editUser = userData.map(prev => prev.user_id === (user as Users).user_id ? { ...(user as Users) } : prev)
    setUserData(editUser)
    toast.success("User updated successfully!");
    setOpenEdit(false)
    setOpen(false)
  }


  return (
    <>
    
      <h1 className='heading'>CRUD OPERATION</h1>
      <Button variant="contained" onClick={handleOpenDialog}>Create</Button>

      <div>
        <FormControlLabel control={<Switch name='phone' checked={toggle.phone} onChange={() => handleToggle('phone')} />} label="Phone" />
        <FormControlLabel control={<Switch name='account' checked={toggle.account} onChange={() => handleToggle('account')} />} label="Account" />
        <FormControlLabel control={<Switch name='action' checked={toggle.action} onChange={() => handleToggle('action')} />} label="Action" />
      </div>

      <UpdateUser openEdit={openEdit} handleUpdate={handleUpdate} setOpenEdit={setOpenEdit} />

      <RemoveUser openDelete={openDelete} handleDelete={handleDelete} setOpenDelete={setOpenDelete} />


      <div>
        <Dialog open={open} fullWidth>
          <DialogTitle>
            {mode === 'create' && 'Create User'}
            {mode === 'edit' && `Edit ${user.fullName} Detail's`}
            {mode === 'view' && `View ${user.fullName} Detail's`}
          </DialogTitle>
          <ImCross style={{ cursor: 'pointer', marginLeft: '550px', marginTop: "-43px" }} onClick={() => setOpen(false)} />
          <DialogContent>
            <form onSubmit={handleSubmit}>
              <div>
                <TextField
                  fullWidth
                  required
                  autoComplete='off'
                  label="Name"
                  variant="outlined"
                  type='text'
                  name='fullName'
                  value={user.fullName}
                  error={!!errors.fullName}
                  helperText={errors.fullName || ""}
                  onChange={handleChange}
                  disabled={mode === 'view'}
                />
              </div>
              <br />
              <div>
                <TextField
                  fullWidth
                  required
                  autoComplete='off'
                  label="Address"
                  variant="outlined"
                  type='text'
                  name='address'
                  value={user.address}
                  error={!!errors.address}
                  helperText={errors.address || ""}
                  onChange={handleChange}
                  disabled={mode === 'view'}
                />
              </div>
              <br />
              <div>
                <TextField
                  fullWidth
                  required
                  autoComplete='off'
                  label="Phone"
                  variant="outlined"
                  type='text'
                  name='phone'
                  value={user.phone}
                  error={!!errors.phone}
                  helperText={errors.phone || ""}
                  onChange={handleChange}
                  disabled={mode === 'view'}
                />
              </div>
              <br />
              <div>
                <TextField
                  fullWidth
                  required
                  autoComplete='off'
                  label="Account"
                  variant="outlined"
                  type='text'
                  name='account'
                  value={user.account}
                  error={!!errors.account}
                  helperText={errors.account || ""}
                  onChange={handleChange}
                  disabled={mode === 'view'}
                />
              </div>
              <br />
              <div>
                {mode === 'view' ? '' : <Button type={mode === 'create' ? 'submit' : undefined} variant='contained' onClick={mode === 'edit' ? handleUpdateEdit : undefined}>{mode === 'create' ? 'Create' : "Edit"}</Button>}
              </div>

            </form>
          </DialogContent>

        </Dialog>
      </div>

      <div>
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>S.No</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Address</TableCell>
                {toggle.phone && <TableCell>Phone</TableCell>}
                {toggle.account && <TableCell>Account</TableCell>}
                {toggle.action && <TableCell>Action</TableCell>}
              </TableRow>
            </TableHead>
            <TableBody>
              {userData.map((item, index) => {
                return (
                  <>
                    <TableRow key={index}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>{item.fullName}</TableCell>
                      <TableCell>{item.address}</TableCell>
                      {toggle.phone && <TableCell>{item.phone}</TableCell>}
                      {toggle.account && <TableCell>{item.account}</TableCell>}
                      {toggle.action &&
                        <TableCell>

                          <Button onClick={(event)=>handleClick(event, item.user_id)}><BsThreeDotsVertical /></Button>


                          <Menu open={openMenu} onClick={()=>setOpenMenu(false)}>
                            <MenuItem> <MdDelete style={{ cursor: 'pointer' }} onClick={() => handleOpenDelete(item.user_id)} /></MenuItem> 
                            <MenuItem><FaEye style={{ cursor: 'pointer' }} onClick={() => handleView(item.user_id)} /></MenuItem> 
                            <MenuItem><FaEdit style={{ cursor: 'pointer' }} onClick={() => handleEdit(item.user_id)} /></MenuItem> 
                          </Menu>
                          
                            {/* &nbsp;
                           &nbsp; */}
                          
                       
                        {/* <StyledMenu/> */}
                          

                           
                          

                          {/* <MdDelete style={{ cursor: 'pointer' }} onClick={() => handleOpenDelete(item.user_id)} /> &nbsp;
                          <FaEye style={{ cursor: 'pointer' }} onClick={() => handleView(item.user_id)} /> &nbsp;
                          <FaEdit style={{ cursor: 'pointer' }} onClick={() => handleEdit(item.user_id)} /> */}
                        </TableCell>}



                    </TableRow>
                  </>
                )
              })}


            </TableBody>
          </Table>
        </TableContainer>


      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  )
}

export default LocalForm
