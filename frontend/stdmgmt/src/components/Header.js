import '../css/Header.css'
const Header=()=>{
    return(
        <div className='header'>
            <a href='/students' className='header-AllStudent'>All Students</a>
            <a href='/add' className='header-AddStudent'>Add Student</a>
        </div>
    )
}
export default Header