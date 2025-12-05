"use client";

import axios from "../lib/api/axios";
import { Card } from "./components/Card";
import Notification from "./components/Notification";
import { useEffect, useState } from "react";

const lockerGroups = [
  { title: "Locker 1 - 40", start: 0, end: 40 },
  { title: "Locker 41 - 80", start: 40, end: 80 },
  { title: "Locker 81 - 120", start: 80, end: 120 },
  { title: "Locker 121 - 136", start: 120, end: 136 },
];

const TableSchema = {
  tableId: 0,
  roomId: 0,
  type: "single", // "single" or "group"
  availability: true,
  username: "", // username of the person who booked it
};
const RoomSchema = {
  roomId: 0,
  type: "standard", // "standard", "computer", etc.
};
const LockerSchema = {
  lockerId: 0,
  availability: true,
  username: "", // username of the person who booked it
};

const LOCKERS_URL = "http://localhost:8080/api/lockers";
const TABLES_URL = "http://localhost:8080/api/tables";

// console.log(lockerData);
const NoteElement = () => (
  <p className="mt-4 text-xs text-gray-500">
    <span className="text-green-600 font-semibold">Green: Available</span> |{" "}
    <span className="text-red-600 font-semibold">Red: Occupied</span>
  </p>
);
export default function Home() {
  const [lockerData, setLockers] = useState([LockerSchema]);
  const [tableData, setTables] = useState([TableSchema]);
  const [roomData, setRooms] = useState([RoomSchema]);
  const [notification, setNotification] = useState({
    message: "",
    type: "" as "success" | "error",
    isVisible: false,
  });
  // Process and set the locker data as needed

  const getTableMapElement = (table: typeof TableSchema) => {
    // table ID is S:id for single, G:id for group
    const prefix = table.type === "single" ? "S" : "G";
    const displayId = `${prefix}${table.tableId}`;
    const isOccupied = !tableData.find((t) => t.tableId === table.tableId)
      ?.availability;

    const getColorByYear = () => {
      const YEAR = 2005;
      const currentYear = new Date().getFullYear();
      const yearDiff = currentYear - YEAR; // Assuming tableId encodes year in last two digits
      if (yearDiff <= 3) {
        return "bg-blue-100 text-blue-800"; // Freshmen
      } else if (yearDiff === 4) {
        return "bg-yellow-100 text-yellow-800"; // Seniors
      } else {
        return "bg-gray-100 text-gray-800"; // Seniors and others
      }
    };

    const color = isOccupied ? getColorByYear() : "bg-green-100 text-green-800";
    // const textColor = isOccupied ? "bg-red-100 text-red-800" : "";

    const handleClick = async () => {
      // check if occupied by fetch data
      // const isOccupied = await axios

      // Redirect to booking page with table ID

      window.location.href = `/dangky/tables/${displayId}`;
    };

    return (
      <button
        type="button"
        key={table.tableId} // Use the numerical ID as the key
        onClick={handleClick}
        className={`w-full aspect-square flex flex-col items-center justify-center text-xs font-bold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 p-1
                          ${color} 
                          ${
                            isOccupied
                              ? "cursor-not-allowed opacity-70"
                              : "hover:bg-green-200 active:shadow-inner"
                          }`}
        disabled={isOccupied} // Disable if already occupied
        title={
          isOccupied
            ? `${displayId} is occupied by ${table.username}`
            : `Click to reserve ${displayId}`
        }
      >
        {displayId}
        <span className="text-xs font-normal opacity-70 mt-0.5">
          ({table.type === "single" ? "Đơn" : "Nhóm"})
        </span>
      </button>
    );
  };
  const getLockerElement = (locker: typeof LockerSchema) => {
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
            ? `L${locker.id} is occupied by ${locker.username}`
            : "Click to reserve"
        }
      >
        {displayId}
      </button>
    );
  };

  useEffect(() => {
<<<<<<< Updated upstream
    // update table every 1 minutes

    // fetch lockers and tables data
    // try {
    // console.log("fetcching locker data");

    axios.get(LOCKERS_URL).then((res) => {
      setLockers(res.data);
      setNotification({
        message: "Error fetching lockers data",
        type: "error",
        isVisible: true,
=======
    axios
      .get(LOCKERS_URL)
      .then((res) => {
        setLockers(res.data);
        setNotification({
          message: "Successfully fetched lockers data",
          type: "success",
          isVisible: true,
        });
      })
      .catch((err) => {
        setNotification({
          message: "Error fetching lockers data",
          type: "error",
          isVisible: true,
        });
>>>>>>> Stashed changes
      });
    axios
      .get(TABLES_URL)
      .then((res) => {
        setTables(res.data);
        setNotification({
          message: "Successfully fetched tables data",
          type: "success",
          isVisible: true,
        });
      })
      .catch((err) => {
        setNotification({
          message: "Error fetching tables data",
          type: "error",
          isVisible: true,
        });
      });
    axios
      .get("http://localhost:8080/api/rooms")
      .then((res) => {
        setRooms(res.data);
        setNotification({
          message: "Successfully fetched rooms data",
          type: "success",
          isVisible: true,
        });
      })
      .catch((err) => {
        setNotification({
          message: "Error fetching rooms data",
          type: "error",
          isVisible: true,
        });
      });
    // Process and set the locker data as needed
    // } catch (error) {
    //   setNotification({
    //     message: "Error fetching lockers data",
    //     type: "error",
    //     isVisible: true,
    //   });
    //   // console.error("Error fetching lockers data:", error);
    // }
  }, []);
  useEffect(() => {
    if (notification.isVisible) {
      const timer = setTimeout(() => {
        setNotification((prev) => ({ ...prev, isVisible: false }));
      }, 10000); // Hide after 10 seconds
      return () => clearTimeout(timer);
    }
  }, [notification.isVisible]);

  return (
    <>
      <Notification
        message={notification.message}
        type={notification.type}
        isVisible={notification.isVisible}
      />
      {/* Work in progress */}
      {/* <Card title="Home" className="w-full max-w-2xl">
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
        <div className="grid grid-cols-1 gap-6 mb-10">
          {lockerGroups.map((group, index) => (
            <Card key={index} title={group.title} className="lg:col-span-4">
              <div
                className={`grid grid-cols-${
                  (group.end - group.start) / 4
                } gap-3 p-4 border border-gray-200 rounded-lg`}
                // className={`grid grid-cols-10 gap-3 p-4 border border-gray-200 rounded-lg`}
              >
                {lockerData
                  .slice(group.start, group.end)
                  .map((locker) => getLockerElement(locker))}
              </div>
              <NoteElement />
            </Card>
          ))}
        </div>

        {/* Library Seats Section */}
        <h2 className="text-2xl font-bold mb-4 text-gray-700">
          Library Seats Status
        </h2>

        <div className="grid grid-cols-1 gap-6 mb-10">
          {roomData.map((room) => (
            <Card
              key={room.roomId}
              title={`Room ${room.roomId}: ${room.type}`}
              className="block w-full"
            >
              {/* Table boxes */}
              <div className="grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-8 gap-3 p-4 border border-gray-200 rounded-lg bg-gray-50">
                {tableData
                  .filter((table) => table.roomId === room.roomId)
                  .map((table) => getTableMapElement(table))}
              </div>

              <NoteElement />
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
