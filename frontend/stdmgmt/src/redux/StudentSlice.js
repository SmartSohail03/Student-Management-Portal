import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import { toast } from 'react-toastify'

const initialState={
    studentList:[],
    studentStatus:false,
    studentErrorMsg:''
}

const StudentSlice=createSlice({
    name:'student',
    initialState,
    reducers:{

    },
    extraReducers:(builder)=>{

        builder
        .addCase(getAllStudentAPICall.fulfilled,(state,action)=>{
            state.studentList=action.payload
            state.studentStatus=true
        })
        .addCase(getAllStudentAPICall.rejected,(state,action)=>{
            state.studentErrorMsg=action.payload
            state.studentStatus=false
        })
        .addCase(deleteStudentAPICall.fulfilled,(state,action)=>{
            
            const updatedList=state.studentList.filter((item,index)=>{
                return item.sid!=action.payload
            })
            state.studentList=updatedList

        })
        .addCase(addStudentAPICall.fulfilled,(state,action)=>{
            state.studentList.push(action.payload)
        })
        .addCase(editStudentAPICall.fulfilled,(state,action)=>{
            const updatedStudentList=action.payload
            state.studentList=state.studentList.map((item,index)=>{
                            // console.log(action.payload,'from edit fulfilled')
                            // console.log(item.sid)
                            // console.log(item.sid==updatedStudentList.sid)
                                if(item.sid==updatedStudentList.sid)
                                {
                                    return updatedStudentList
                                }
                
                return item
            })
        })
    }
})

//API call fro getting all student information

export const getAllStudentAPICall=createAsyncThunk(
    'student/getAllStudents',
    async(id=null,{rejectWithValue})=>{
        try{
            const url='http://localhost:8080/react_axios_demo/api/student'
            const response=await axios.get(url)
            toast.success("Student data fetched successfully")
            return response.data

        }
        catch(error){
            const message=error.response ? error.response.message : 'Failed to fetch student data'
            toast.error(message)
            return rejectWithValue(message)
        }

    }
)

//API call fro deleting the student
export const deleteStudentAPICall=createAsyncThunk(
    'student/delete',
    async(id,{rejectWithValue})=>{
        try{
            const url=`http://localhost:8080/react_axios_demo/api/student/${id}`
            const response =await axios.delete(url)
            toast.success("Student deleted successfully")
            return id
        }
        catch(error){
            const message=error.response?error.response.message:"Failed to Delete"
            toast.error(message)
            return rejectWithValue(message)

        }
    }
)

//API CALL for Adding the Student
export const addStudentAPICall=createAsyncThunk(
    'student/add',
    async(studentObj,{rejectWithValue})=>{
        try{
            const url='http://localhost:8080/react_axios_demo/api/student'
            const response=await axios.post(url,studentObj)
            toast.success('Student has been Addded successfully')
            return response.data
        }
        catch(error){
            const message=error.response?error.response.message:'Failed to Add'
            toast.error(message)
            return rejectWithValue(message)
        }
    }
)

//API Call for Editing Data of Student
export const editStudentAPICall=createAsyncThunk(
    'student/edit',
    async({sid,updatedStudentInfo},{rejectWithValue})=>{
        try{
        const url=`http://localhost:8080/react_axios_demo/api/student/${sid}`
        const response=await axios.patch(url,updatedStudentInfo)
        toast.success('Student Data has been Edited Successfully')
        return response.data
    }
    catch(error){
        const message=error.message?error.response.message:'Failed to Updated the data'
        toast.error(message)
        return rejectWithValue(message)
    }
    }
    
)



export const {}=StudentSlice.actions
export default StudentSlice.reducer