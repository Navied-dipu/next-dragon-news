
import Navbar from '../component/shared/Navbar'

export default function Authlayout({ children }) {
    return (
        <div>
            <Navbar></Navbar>
            {children}</div>
    )
}
