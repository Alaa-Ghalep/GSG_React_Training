// export default function Index({ name, age, img }) {
//     return (
//         <>
//             <div className='avatar'>
//                 <h1>Welcome to avatar Page</h1>
//                 <p>My name is <strong>{name}</strong></p>
//                 <p>My age is <strong>{age}</strong></p>
//                 <p>My Image is <strong>{img}</strong></p>

//             </div>
//         </>
//     )
// }   

export default function Index({children}) {
    return (
        <>
            <div className='avatar'>
                <h1>Welcome to avatar Page</h1>
            {children}

            </div>
        </>
    )
}   