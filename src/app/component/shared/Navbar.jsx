'use client'
import Image from 'next/image'
import Link from 'next/link'
import userimg from '@/assets/user.png'
import Navlink from './Navlink'
import { authClient } from '@/lib/auth-client'

export default function Navbar() {
  const { data: session, isPanding } = authClient.useSession()
  const user = session?.user
  // console.log(user)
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
        <h2>{user?.name}</h2>
        <Image src={userimg} alt="Logo" width={40} height={50} />
        {isPanding ? <span className="loading loading-spinner loading-lg"></span> :
          user ? <button onClick={() => authClient.signOut()} className='bg-red-500 text-white px-3 py-1 rounded'>Logout</button>
            : <Link href="/login" className='bg-blue-500 text-white px-3 py-1 rounded'>Login</Link>
        }
      </div>
    </div>
  )
}
