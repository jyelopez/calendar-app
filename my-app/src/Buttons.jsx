import './Buttons.jsx'


function Buttons({ onIncrement, onDecrement }){

    

    return (
        <div className='btns'>
            <div className='button-up'>
                <button onClick={onIncrement}>^</button>
            </div>
            <div className='button-down'>
                <button onClick={onDecrement}>v</button>
            </div>
        </div>
    )
}

export default Buttons