import './Header.jsx'
import './Header.css'

function Header({month, year }){

    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    return (
        <div className='header-container'>
            <div className='month'>
                <h3>{monthNames[month]}</h3>
            </div>
            <div className='year'>
                <h3>{year}</h3>
            </div>
        </div>
    )
}

export default Header