import React from 'react';
import '../styles/button.css';

function Button({ label = 'My Button', clickButton = true, handleClick }) {
    return (
        <button
            className={clickButton ? 'click-button' : 'reset-button'}
            onClick={handleClick}
        >{label}</button>
    );
}

export default Button;
