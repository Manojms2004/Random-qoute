import React from 'react'
import { Link } from 'react-router-dom'
export default function Welcome() {
    return (
        <div className='h-[100vh] w-[100%] flex flex-col justify-center items-center'>
            <p style={{ fontSize: "130px" }}>Welcome</p>
            <Link to="/ran">
                <button className='bg-red-500 text-white w-20 h-10 border-white rounded-sm font-bold'>Click</button>
            </Link>
        </div>
    )
}
