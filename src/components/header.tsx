import { Navbar } from "./navBar"
export const Header = () => {
    return (
        <header className='flex justify-between'>
            <a href="/">
                <img className='w20' src="/public/images/logo.svg" alt="Logo" />
            </a>
        <Navbar/>    
        </header>
    )
}