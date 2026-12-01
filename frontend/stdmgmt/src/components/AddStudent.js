import React from 'react'
import '../css/AddStudent.css'
import { useDispatch } from 'react-redux'
import { addStudentAPICall } from '../redux/StudentSlice'
import { useNavigate } from 'react-router-dom'
const AddStudent=()=>{

    const [formData,setformData]=React.useState({sname:'', sfee:'', saddress:'', scourse:''})

    const dispatch=useDispatch()

    const navigate=useNavigate()


  const handleInputs=(e)=>{
                setformData({
                    ...formData,
                    [e.target.name]:e.target.value
                })
                console.log(formData)
            }

  const handleSubmit=(e)=>{
                e.preventDefault();
                console.log(formData)
                dispatch(addStudentAPICall(formData))

                setformData({sname:'', sfee:'', saddress:'', scourse:''})
                
                navigate('/students')
            }

  const handlereset=(e)=>{
                setformData({
                        sname:'', sfee:'', saddress:'', scourse:''
                })
                console.log(formData)
            }


 return(
    <React.Fragment>
        <div className='addForm '>
                <h3>Add Student</h3>
                <hr></hr>
            
            <form className='formEntry mt-5' onSubmit={handleSubmit}>
                <div className='form-group mb-3'>
                    <label className='form-label'>Student Name : </label>
                    <input className='form-control' type='text' placeholder='Student Name' name='sname' value={formData.sname} onChange={handleInputs}/>
                </div>

                <div className='form-group mb-3'>
                    <label className='form-label'>Student Course : </label>
                    <input className='form-control' type='text' placeholder='Course' name='scourse' value={formData.scourse} onChange={handleInputs}/>
                </div>
                
                <div className='form-group mb-3'>
                    <label className='form-label'>Student Fee : </label>
                    <input className='form-control' type='number' placeholder='Student Fee' name='sfee' value={formData.sfee} onChange={handleInputs}/>
                </div>
                
                <div className='form-group mb-3'>
                    <label className='form-label'>Student Address : </label>
                    <input className='form-control' type='text' placeholder='Address' name='saddress' value={formData.saddress} onChange={handleInputs}/>
                </div>
                
                <div className='form-group mb-3'>
                    <input type="submit" value="Add Student" className='btn btn-primary  mt-4'  />
                </div>
                
                <div className='form-group mb-3'>
                    <input type="button" value="Reset Form" className='btn btn-secondary ' onClick={handlereset}                                                         />
                </div>

            </form>

        </div>
    </React.Fragment>
 )
}
export default AddStudent