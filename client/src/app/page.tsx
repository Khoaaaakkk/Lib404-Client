"use client";

import axios from "../lib/api/axios";
import { Card } from "./components/Card";
import { useEffect, useState } from "react";

const RoomList = [
  { id: 101, type: "Standard" },
  { id: 102, type: "Silent Study" },
  { id: 201, type: "Standard" },
  { id: 202, type: "Silent Study" },
];

const tableData = [{}];
// { id: 1, roomId: 101, type: "single", availability: false, user: "23520733" },

// let lockerData = [{}];
// {id: 1, availability: true, user: ""}
const LOCKERS_URL = "http://localhost:8080/api/lockers";
console.log(tableData);
// console.log(lockerData);

const generateData = () => {
  //   // console.log("generate...");
  const n = 40;
  //   for (let i = 1; i <= n; i++) {
  //     const avai = Math.random() < 0.5 ? true : false;
  //     lockerData.push({
  //       id: i,
  //       availability: avai,
  //       user: !avai ? `23520${8000 + i}` : "",
  //     });
  //   }
  for (let i = 1; i <= n; i++) {
    const avai = Math.random() < 0.5 ? true : false;
    tableData.push({
      id: i,
      roomId: 101,
      type: "single",
      availability: avai,
      user: !avai ? `23520${7000 + i}` : "",
    });
  }
  //   for (let i = n + 1; i <= 2 * n; i++) {
  //     const avai = Math.random() < 0.5 ? true : false;
  //     tableData.push({
  //       id: i,
  //       roomId: 102,
  //       type: "single",
  //       availability: avai,
  //       user: !avai ? `23520${7000 + i}` : "",
  //     });
  //   }
  //   for (let i = 2 * n + 1; i <= 3 * n; i++) {
  //     const avai = Math.random() < 0.5 ? true : false;
  //     tableData.push({
  //       id: i,
  //       roomId: 201,
  //       type: "single",
  //       availability: avai,
  //       user: !avai ? `23520${7000 + i}` : "",
  //     });
  //   }
  //   for (let i = 3 * n + 1; i <= 4 * n; i++) {
  //     const avai = Math.random() < 0.5 ? true : false;
  //     tableData.push({
  //       id: i,
  //       roomId: 202,
  //       type: "single",
  //       availability: avai,
  //       user: !avai ? `23520${7000 + i}` : "",
  //     });
  //   }
};
generateData();
export default function Home() {
  const [lockerData, setLockers] = useState([]);

  try {
    console.log("fetcching data");

    axios.get(LOCKERS_URL).then((res) => {
      setLockers(res.data);
      console.log("Lockers data fetched:", res.data);
    });

    // Process and set the locker data as needed
  } catch (error) {
    console.error("Error fetching lockers data:", error);
  }

  const getTableMapElement = (table) => {
    // table ID is S:id for single, G:id for group
    const prefix = table.type === "single" ? "S" : "G";
    const displayId = `${prefix}${table.id}`;
    const isOccupied = !tableData.find((t) => t.id === table.id)?.availability;

    const bgColor = isOccupied ? "bg-red-100" : "bg-green-100";
    const textColor = isOccupied ? "text-red-800" : "text-green-800";

    const handleClick = async () => {
      // check if occupied by fetch data
      // const isOccupied = await axios

      // Redirect to booking page with table ID

      window.location.href = `/dangky/tables/${displayId}`;
    };

    return (
      <button
        type="button"
        key={table.id} // Use the numerical ID as the key
        onClick={handleClick}
        className={`w-full aspect-square flex flex-col items-center justify-center text-xs font-bold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 p-1
                          ${bgColor} ${textColor}
                          ${
                            isOccupied
                              ? "cursor-not-allowed opacity-70"
                              : "hover:bg-green-200 active:shadow-inner"
                          }`}
        disabled={isOccupied} // Disable if already occupied
        title={
          isOccupied
            ? `${displayId} is occupied by ${table.user}`
            : `Click to reserve ${displayId}`
        }
      >
        {displayId}
        <span className="text-xs font-normal opacity-70 mt-0.5">
          ({table.type === "single" ? "Desk" : "Table"})
        </span>
      </button>
    );
  };
  const getLockerElement = (locker) => {
    // this occupied status is from local data

    const prefix = "L";
    const displayId = `${prefix}${locker.lockerId}`;
    const isOccupied = !lockerData.find((l) => l.lockerId === locker.lockerId)
      ?.availability;

    const bgColor = isOccupied ? "bg-red-100" : "bg-green-100";
    const textColor = isOccupied ? "text-red-800" : "text-green-800";

    const handleClick = async () => {
      // check if occupied by fetch data before redirecting
      // const isOccupied = await axios
      //   .get(`/lockers/${lockerId}/status`)
      //   .then((res) => {
      //     return !res.data.availability;
      //   });

      // Redirect to locker booking page
      window.location.href = `/dangky/lockers/${displayId}`;
    };

    return (
      <button
        type="button"
        key={locker.id} // Use the numerical ID as the key
        onClick={handleClick}
        className={`w-10 h-10 aspect-square flex items-center justify-center text-sm font-bold rounded-lg shadow-md hover:shadow-lg transition-all duration-200
                          ${bgColor} ${textColor}
                          ${
                            isOccupied
                              ? "cursor-not-allowed opacity-70"
                              : "hover:bg-green-200 active:shadow-inner"
                          }`}
        disabled={isOccupied}
        title={
          isOccupied
            ? `L${locker.id} is occupied by ${locker.user}`
            : "Click to reserve"
        }
      >
        {displayId}
      </button>
    );
  };

  useEffect(() => {
    // update table every 1 minutes
    const interval = setInterval(async () => {
      // TODO:
      // fetch updated data here if needed
      // const getLockers = async () => {

      // };
      // path.api.lockers
      // path.api.tables

      console.log("Refreshing data...");
      // For now, we just log to console
    }, 60000); // 60000 ms = 1 minute
    return () => clearInterval(interval);
  }, []);
  return (
    <>
      {/* <Card title="Home" width="w-full max-w-2xl">
        <div className="text-center text-gray-600">
          Home Page - Coming Soon!
        </div>
      </Card> */}

      <div className=" max-w-6xl mx-auto p-4">
        <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-800">
          Library Status
        </h1>
        {/* Lockers Section */}
        <h2 className="text-2xl font-bold mb-4 text-gray-700">Locker Status</h2>
        <div className="grid grid-cols-1 gap-6">
          <Card title="Lockers" className="lg:col-span-4">
            {/* Locker box */}
            {/* <div className="grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-10 gap-3 p-4 border border-gray-200 rounded-lg">
                {lockerData
                .filter((locker) => locker.lockerId !== undefined)
                .map((locker) => getLockerElement(locker))}
            </div> */}

            <h2>Nhóm 1: Khóa L1 - L40</h2>
            <div className="grid grid-cols-10 gap-3 p-4 border border-gray-200 rounded-lg">
              {lockerData
                .slice(0, 40)
                .map((locker) => getLockerElement(locker))}
            </div>

            <h2>Nhóm 2: Khóa L41 - L80</h2>
            <div className="grid grid-cols-10 gap-3 p-4 border border-gray-200 rounded-lg">
              {lockerData
                .slice(40, 80)
                .map((locker) => getLockerElement(locker))}
            </div>
            <h2>Nhóm 3: Khóa L81 - L120</h2>
            <div className="grid grid-cols-10 gap-3 p-4 border border-gray-200 rounded-lg">
              {lockerData
                .slice(80, 120)
                .map((locker) => getLockerElement(locker))}
            </div>
            <h2>Nhóm 4: Khóa L121 - L136</h2>
            <div className="grid grid-cols-10 gap-3 p-4 border border-gray-200 rounded-lg">
              {lockerData
                .slice(120, 136)
                .map((locker) => getLockerElement(locker))}
            </div>

            <h2>Khóa L121 - L136 (4 cột)</h2>
            <div
              className="grid grid-cols-10 gap-3 p-4 border border-gray-200 rounded-lg"
              style={{ gridTemplateColumns: `repeat(${4}, minmax(0, 1fr))` }}
            >
              {lockerData
                .slice(120, 136)
                .map((locker) => getLockerElement(locker))}
            </div>

            <p className="mt-4 text-xs text-gray-500">
              <span className="text-green-600 font-semibold">
                Green: Available
              </span>{" "}
              |{" "}
              <span className="text-red-600 font-semibold">Red: Occupied</span>
            </p>
          </Card>
        </div>

        {/* Library Seats Section */}
        <h2 className="text-2xl font-bold mb-4 text-gray-700">
          Library Seats Status
        </h2>

        <div className="grid grid-cols-1 gap-6 mb-10">
          {RoomList.map((room) => (
            <Card
              key={room.id}
              title={`Room ${room.id}: ${room.type}`}
              className="block w-full"
            >
              {/* Table boxes */}
              <div className="grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-8 gap-3 p-4 border border-gray-200 rounded-lg bg-gray-50">
                {tableData
                  .filter((table) => table.roomId === room.id)
                  .map((table) => getTableMapElement(table))}
              </div>
              <p className="mt-4 text-xs text-gray-500">
                <span className="text-green-600 font-semibold">
                  Green: Available
                </span>{" "}
                |{" "}
                <span className="text-red-600 font-semibold">
                  Red: Occupied
                </span>
              </p>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
