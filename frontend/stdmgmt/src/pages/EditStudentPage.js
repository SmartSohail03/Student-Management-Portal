import React, { useEffect } from 'react'
import Header from '../components/Header'
import EditStudent from '../components/EditStudent';
import { useParams } from 'react-router-dom';



const EditStudentPage=()=>{

    // const id=useParams() // here params collect the data (here id) from url
    // console.log(id)  //id i form of array

    const {id}=useParams()

    return (
        <React.Fragment>
            <Header/>
            {/* <EditStudent id={id}/> */}
            <EditStudent id={id} />
        </React.Fragment>
    )

    
}
export default EditStudentPage;