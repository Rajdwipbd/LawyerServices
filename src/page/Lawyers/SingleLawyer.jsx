import React from 'react';
import Services from '../../components/Services';
import { Link } from 'react-router-dom';

const SingleLawyer = ({ lawyers }) => {
    const { name, license_no, expert_on, experience, img } = lawyers;
    // console.log(lawyers)
    return (
        <div>
            <div className='flex box-content  my-3'>

                <div className='w-1/2 p-4'><img src={img} alt="" className='max-w-40 max-h-39 mx-8' /></div>

                <div className=' w-1/2 px-2 flex flex-col gap-2'>
                    <span className="badge badge-xs badge-warning">{experience} experience</span>
                    <h1>{name}</h1>
                    <p>{expert_on}</p>
                    <p ><span className='opacity-80'>license no:</span> {license_no}</p>
                    <Link to={`/lawyer/${lawyers.id}`}><button className=' btn btn-wide rounded-3xl text-blue-500'> View Details</button></Link>
                </div>
            </div>

        </div>
    );
};

export default SingleLawyer;