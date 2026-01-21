import Avatar from '../avatar/index.jsx'
export default function Index() {
    return (
        <>
            <div className='profile'>
                <h1>Welcome to profile Page</h1>
                {/* <Avatar name="alaa" age="22" img="this is my image" /> */}
                <Avatar >
                    <p>My name is <strong>Alaa</strong></p>
                    <p>My age is <strong>22</strong></p>
                    <p>My Image is <strong>image</strong></p>
                </Avatar>
            </div>
        </>
    )
}