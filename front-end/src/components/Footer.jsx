import './Footer.css'

export function Footer({adminId}) {
    console.log(adminId,'setAdminIdsetAdminId')
    
    function gotoLogin(){
        window.location='/login'
    }
    function LogOut(){
        localStorage.clear()
    } 
    return (
        <footer>
            {adminId==null? <i class="bi bi-pencil-fill" onClick={gotoLogin}></i>:<button onClick={LogOut}>cancel</button>}

            <span>Copyright © 2025 CodingNepal All Rights Reserved</span>
            <a href="#home-section"><i class="bi bi-arrow-up"></i></a>
        </footer>
    )
}