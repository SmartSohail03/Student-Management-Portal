import React, { useEffect } from 'react'
import '../css/EditStudent.css'
import { useDispatch, useSelector } from 'react-redux'

import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { editStudentAPICall } from '../redux/StudentSlice'

const EditStudent=({id})=>{

    const navigate=useNavigate()    
    
    const {studentList}=useSelector((state)=>state.student)


    const dispatch=useDispatch()


    const [formData,setformData]=React.useState({sid:'',sname:'',sfee:'',scourse:'',saddress:''})

    const handleInputs=(e)=>{
        setformData(
            {
                ...formData,
                [e.target.name]:e.target.value
            }
        )
    }

    const handleSubmit=(e)=>{
        e.preventDefault();

        const sid=formData.sid                    
        const updatedStudentInfo={           
            sname:formData.sname,
            sfee:formData.sfee,
            scourse:formData.scourse,
            saddress:formData.saddress
        }                                         
        //  the data is sent id, remaining data seperately
        console.log(formData)

        dispatch(editStudentAPICall({sid:sid,updatedStudentInfo:updatedStudentInfo}))  //the data is in object form
        
         navigate('/students')
    
    }

    
    console.log(id+'from params') 
    console.log(studentList)
    const reqStudent=studentList.find((item,index)=>{
        return item.sid==id
    })
    
    useEffect(()=>{
        
        if(reqStudent)setformData(reqStudent)
    },[id,studentList])


    

    return(
        <div className="edit ">
            <h3>Edit Student</h3>
            <hr></hr>
            
            <form className='mt-5' onSubmit={handleSubmit}>

                <div className='formEdit'>

                    <div className='form-group mb-3'>
                        <label className='form-label'>Student ID</label>
                        <input className='form-control' type='text' name='sid' value={formData.sid} onChange={handleInputs}/>
                    </div>

                    <div className='form-group mb-3'> 
                        <label className='form-label'>Student Name</label>
                        <input className='form-control' type='text' name='sname' value={formData.sname} onChange={handleInputs}/>
                    </div>

                    <div className='form-group mb-3'> 
                        <label className='form-label'>Student Fee</label>
                        <input className='form-control' type='text' name='sfee' value={formData.sfee} onChange={handleInputs}/>
                    </div>
                    
                    <div className='form-group mb-3'> 
                        <label className='form-label'>Student Course</label>
                        <input className='form-control' type='text' name='scourse' value={formData.scourse} onChange={handleInputs}/>
                    </div>

                    <div className='form-group mb-3'> 
                        <label className='form-label'>Student Address</label>
                        <input className='form-control' type='text' name='saddress' value={formData.saddress} onChange={handleInputs}/>
                    </div>

                    <div className='form-group mb-3'>
                        <input type='submit' value='Edit Student' className='btn btn-success'/>
                    </div>
                    
                </div>

            </form>


        </div>
    )
}
export default EditStudent