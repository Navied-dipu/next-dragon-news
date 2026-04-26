import Image from 'next/image'
import Link from 'next/link'
import user from '@/assets/user.png'
import Navlink from './Navlink'

export default function Navbar() {
  return (
    <div className='flex justify-evenly items-center pt-5'>

      <div></div>
      <div >
        <ul className='flex justify-evenly items-center gap-2'>
          <li><Navlink href="/">Home</Navlink></li>
          <li><Navlink href="/about">About</Navlink></li>
          <li><Navlink href="/carear">Carear</Navlink></li>
        </ul>
      </div>
      <div className='flex justify-between items-center gap-2'>
        <Image src={user} alt="Logo" width={40} height={50} />
        <button className='btn bg-pink-400'><Link href={'/login'}>Login</Link></button>
      </div>
    </div>
  )
}
