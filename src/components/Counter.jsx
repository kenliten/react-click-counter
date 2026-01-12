import React from 'react';
import '../styles/counter.css';

function Counter({ numClicks = 0 }) {
    return (
        <div className='counter'>
            {numClicks}
        </div>
    );
}

export default Counter;
