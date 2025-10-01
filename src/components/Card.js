import React from 'react';
import 'tachyons';
const Card = (props) => {
    const {name, email, id} = props;
    return (
        <div className='tc bg-light-green dib br3 pa3 ma2 grow bw2 shadow=5'>
            {/* Intead of single quote use back tick for the src*/}
            <img alt ='robots' src={`https://robohash.org/${id}?200x200`}></img>
            <div>
                <h2>{name}</h2>
                <p>{email}</p>
                <p>https://robohash.org/${props.id}?200x200</p>
            </div>
        </div>
    );
}

export default Card;