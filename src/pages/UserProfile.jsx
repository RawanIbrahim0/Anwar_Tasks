import { useEffect } from 'react';
import {useSStore} from '../components/useSStore'



const UserProfile = () => {
  const { user, setFirstName,setLastName,setFullName, setAge } = useSStore()

  useEffect(() => {
    setFirstName('Rawan')
    setLastName('Ibrahim')
    setAge(24);           
  }, [setFirstName,setLastName,setAge])

  return (
    <div>
     <h1 className="mb-20 font-black text-yellow-300 pt-30"> User Profile </h1>
      <p><strong>FullName:</strong> {setFullName()}</p>
      <p><strong>First Name:</strong> {user.firstName}</p>
      <p><strong>Last Name:</strong> {user.lastName}</p>
      <p><strong>Age:</strong> {user.age}</p>
    </div>
  )
}

export default UserProfile;
