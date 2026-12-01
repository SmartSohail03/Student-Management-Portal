import { useDispatch, useSelector } from 'react-redux'
import '../css/StudentInfo.css'
import {useEffect} from 'react'
import {deleteStudentAPICall, getAllStudentAPICall} from '../redux/StudentSlice'
import { useNavigate } from 'react-router-dom'
const StudentInfo=()=>{

    const {studentList,studentStatus,studentErrorMsg}=useSelector((state)=>state.student)
    console.log(studentList,studentStatus,studentErrorMsg)

    const dispatch=useDispatch()

    const navigate=useNavigate()

    useEffect(()=>{
        if(studentStatus===false)
        {
            dispatch(getAllStudentAPICall())
        }
    },[studentList,dispatch])


    const handleEditStudentbutton=(id)=>{
        
        console.log(id)
        navigate(`/edit/${id}`)
    }
    

    return(
        <div className="studentinfo">
            <h2>List of Students: {studentList.length}</h2>
            <hr></hr>
            {
                studentList.length<=0?<h3>No Students Found</h3>:
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Fee</th>
                            <th>Course</th>
                            <th>Address</th>
                            <th>Edit</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            studentList.map((item,index)=><tr key={index}>                                      
                                <td>{item.sid}</td>
                                <td>{item.sname}</td>
                                <td>{item.sfee}</td>
                                <td>{item.scourse}</td>
                                <td>{item.saddress}</td>
                                <td><button className='btn btn-primary' onClick={()=>handleEditStudentbutton(item.sid)}>Edit</button></td>
                                <td><button className='btn btn-danger' onClick={()=>dispatch(deleteStudentAPICall(item.sid))}>Delete</button></td>
                            </tr>
                            
                        )}
                    </tbody>
                </table>

            }
        </div>
    )
}
export default StudentInfo