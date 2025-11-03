"use client";
import { Trash2 , Copy} from "lucide-react"
import { useState } from "react";
type InviteRow = {
    id: number,
    email: string,
    role: string,
}

const sampleRow : InviteRow[] = [
    {
        id:1,
        email:"JohnWick@Gmail.com",
        role:"Admin"
    },
    {
        id:2,
        email:"Wick@Gmail.com",
        role:"Member"
    },
    {
        id:3,
        email:"Wick123@Gmail.com",
        role:"Member"
    },
]


export default function Invite() {
    const [copied,setcopied] = useState<string|null>(null);

const handleCopy = async (email:string) =>{
    try{
        await navigator.clipboard.writeText(email)
        setcopied(email);
        setTimeout(() => setcopied(null), 2000);
    }catch(err){
        console.error("Failed to copy: ", err);
    }
}
  return (
    <>
        <div className="flex gap-x-6">
            <div className="w-1/3 gap-y-2 p-6 rounded-lg shadow-xl flex flex-col bg-white">
                {/* card 1 */}
                <h2 className="text-2xl font-semibold mb-4 text-black">Invite your Editor</h2>
                <input className="p-4 border border-gray-300 rounded-md text-lg text-gray-500" type='email' placeholder="Enter Email"/>
                <p className="mt-2 text-gray-600 ">This feature requires a paid add on <span className="text-blue-800 underline cursor-pointer">About editor role</span> .</p>
                <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Invite</button>
                
            </div>
            <div className="w-2/3 p-6 rounded-lg shadow-xl bg-white">
                {/* card 2 */}
                <h2 className="text-2xl font-semibold mb-4 text-black">Editors</h2>
                <div className="rounded-md overflow-hidden">
                    <table className="min-w-full border border-gray-200 rounded-md">
                    <thead>
                        <tr>
                            <th className="px-4 py-3 text-left text-blue-600 font-medium">User</th>
                            <th className="px-4 py-3 text-left text-blue-600 font-medium">Role</th>
                        </tr>
                    </thead>
                    <tbody className="text-black">
                        {sampleRow.map((row) => (
                            <tr key={row.id} className="border-t border-gray-200">
                                <td className="px-4 py-3">{row.email}
                                <Copy className="inline ml-2 cursor-pointer"
                                    onClick={()=>handleCopy(row.email)}
                                />
                                </td>
                                <td className="px-4 py-3 flex items-center justify-between">
                                    <span>{row.role}</span>
                                    <Trash2 color="red" className="hover:cursor-pointer"/>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                </div>
                
            </div>

        </div>
    </>
  )
}


