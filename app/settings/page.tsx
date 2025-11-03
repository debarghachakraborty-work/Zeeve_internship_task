"use client";

import { useState } from "react";
import {
  SquareUserRound,
  ShoppingCart,
  ReceiptText,
  SquareChartGanttIcon,
  UsersRound,
} from "lucide-react";


import Billing from "./_components/Billing";
import MyProfile from "./_components/MyProfile";
import Subscription from "./_components/Subscription";
import Logs from "./_components/Logs";
import Invite from "./_components/Invite";

export default function SettingsPage() {
  const [active, setActive] = useState([true, false, false, false, false]);

  const menuItems = [
    { icon: <SquareUserRound color={active[0] ? "blue" : "black"} size={22} />, label: "My Profile" },
    { icon: <ShoppingCart color={active[1] ? "blue" : "black"} size={22} />, label: "Subscription" },
    { icon: <ReceiptText color={active[2] ? "blue" : "black"} size={22} />, label: "Billing" },
    { icon: <SquareChartGanttIcon color={active[3] ? "blue" : "black"} size={22} />, label: "Activity Logs" },
    { icon: <UsersRound color={active[4] ? "blue" : "black"} size={22} />, label: "Member Invite" },
  ];

  const handleClick = (index: number) => {
    const newActive = new Array(menuItems.length);
    newActive.fill(false);
    newActive[index] = true;
    setActive(newActive);
  };

  return (
    <div className="flex overflow-y-auto">
      
      <div className="flex-1 flex flex-col">

        <main className="flex-1 p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-semibold mt-2 pt-2 px-6 ">My Account</h1>
            <p className="text-gray-600 px-6 text-sm">Manage your subscriptions and cloud settings</p>
          </div>

          {/* Menu bar */}
          <div className="p-6 mt-4 mx-4 bg-white rounded-xl shadow-xl flex gap-6">
            {menuItems.map((item, index) => (
              <div
                key={item.label}
                onClick={() => handleClick(index)}
                className={`relative flex space-x-2 ml-4 cursor-pointer before:absolute before:left-0 before:bottom-0 before:w-full
                  before:h-1 before:bg-blue-700 before:opacity-0 hover:before:opacity-100 text-gray-600 before:transition-opacity hover:text-blue-700 ${
                    active[index] ? "text-blue-700 before:opacity-100" : ""
                  }`}
              >
                {item.icon}
                <span className={`text-black font-bold hover:text-blue-700 ${active[index] ? "text-blue-700" : ""}`}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
          {active[0] && <MyProfile />}
          {active[1] && <Subscription />}
          {active[2] && <Billing />}
          {/* activity logs is only on */}
          {active[3] && (
            <>
              <h2 className="text-2xl font-semibold mt-2 pt-4 px-6 mb-4 ">Activity Logs</h2>
              <div className="mt-2 mx-4 p-6 bg-white rounded-2xl shadow-2xl">
                <Logs />
              </div>
            </>
          )}

          {/* member invite is only on */}
          {active[4] && (
            <>
              <h2 className="text-2xl font-semibold mt-2 pt-6 px-6 mb-4 ">Invite Members</h2>
              <div className="mt-2 mx-4 p-2">
                <Invite />
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
