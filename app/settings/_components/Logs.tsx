import { SlidersHorizontal } from "lucide-react"
type LogRow = {
  id: number ,
  name : string,
  description: string,
  resourceType: string,
  timestamp:string
}

const sampleRows: LogRow[] = [
  {
    id: 1,
    name: "User Login",
    description: "user Logged In",
    resourceType: "LOGIN",
    timestamp: new Date().toISOString(),
  },
  {
    id: 2,
    name: "Network Creation",
    description: "Network 'newwww' creation initiated",
    resourceType: "Network",
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
  },
  {
    id: 3,
    name: "WorkSpace Deletion",
    description: "WorkSpace 'WorkSpace12feb' deleted",
    resourceType: "WORKSPACE",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
  {
    id: 4,
    name: "Network Deletion",
    description: "Network ",
    resourceType: "WORKSPACE",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
  {
    id: 5,
    name: "Network Creation",
    description: "WorkSpace 'WorkSpace12feb' deleted",
    resourceType: "WORKSPACE",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
]
export default function Logs() {
  return (
    <>
    <div className="flex justify-between">
      <div className="flex gap-4 mb-4">
        <div className=" flex w-40 p-2 justify-between rounded-lg border border-gray-300">
          <p className="text-gray-500">Name</p>
          <select name="" id=""></select></div>
        <div className=" flex w-40 p-2 justify-between rounded-lg border border-gray-300">
          <p className="text-gray-500">Resource Type</p>
          <select name="" id=""></select></div>
      </div>
      <div className="flex items-center px-4 py-2 gap-2 mb-4  rounded-lg border border-blue-800 p-2 cursor-pointer bg-blue-700 ">
        <SlidersHorizontal size={24} color="white"  />
        <span className="text-white">Reset filters</span>
      </div>
    </div>
      <div className="overflow-x-auto rounded-xl">
        <table className="min-w-full border border-gray-200 ">
          <thead>
            <tr className="bg-white">
              <th className="px-4 py-3 text-left text-blue-600 font-medium border border-gray-200">Name</th>
              <th className="px-4 py-3 text-left text-blue-600 font-medium border border-gray-200">Description</th>
              <th className="px-4 py-3 text-left text-blue-600 font-medium border border-gray-200">Resource Type</th>
              <th className="px-4 py-3 text-left text-blue-600 font-medium border border-gray-200">Timestamp</th>
            </tr>
            </thead>
            <tbody className="bg-white">
          {sampleRows.map((r) => (
            <tr key={r.id} className="odd:bg-white even:bg-gray-50">
              <td className="px-4 py-3 text-sm text-black  border border-gray-200">{r.name}</td>
              <td className="px-4 py-3 text-sm text-black  border border-gray-200">{r.description}</td>
              <td className="px-4 py-3 text-sm text-black border border-gray-200">{r.resourceType}</td>
              <td className="px-4 py-3 text-sm text-black border border-gray-200">
                {new Date(r.timestamp).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
        </table>
      </div>
    </>
  )
}



