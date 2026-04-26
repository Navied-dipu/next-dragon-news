import logo from '@/assets/logo.png';
import Image from 'next/image';
import { format } from "date-fns";
export default function Header() {
  return (
    <div className='mx-auto text-center space-y-4 mt-5'>
      <Image src={logo} alt="logo" width={300} height={300} className='mx-auto'></Image>
      <p>Jurnalisum without fear and favor</p>
      <p>{format(new Date(), "EEEE, MMM dd, yyyy")}</p>
    </div>
  )
}
