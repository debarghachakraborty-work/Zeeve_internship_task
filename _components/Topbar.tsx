import { BellIcon, PhoneIcon, CircleUserRound } from "lucide-react"

export default function Topbar() {
  return (
    <>
    
      <header className="w-full h-26 pb-2 p-4 flex items-center justify-end px-4 border-b border-gray-700 shadow-sm sticky top-0 left-0 right-0 z-50 ">
        <div className="gap-2 flex items-center justify-between mr-6">
          <button style={{ background: "#5D3FD3" }} className="p-2 cursor-pointer w-64 flex justify-center rounded-sm text-white text-2xl mr-4">
            <PhoneIcon style={{ height: "auto", marginRight: "8px" }} color="white" />Talk to Expert
          </button>
          <CircleUserRound size={40}  className="mr-4" />
          <BellIcon className="mr-4"  size={30} />
        </div>
      </header>
    </>
  );
}


