"use client";

import axios from "../lib/api/axios";
import { Card } from "./components/Card";
import { useEffect } from "react";

const RoomList = [
  { id: 101, type: "Standard" },
  { id: 102, type: "Silent Study" },
  { id: 201, type: "Standard" },
  { id: 202, type: "Silent Study" },
];

const seatData = [
  { id: 1, roomId: 101, type: "single", availability: false },
  { id: 2, roomId: 101, type: "single", availability: true },
  { id: 3, roomId: 101, type: "single", availability: false },
  { id: 4, roomId: 101, type: "single", availability: true },
  { id: 5, roomId: 102, type: "group", availability: true },
  { id: 6, roomId: 102, type: "group", availability: false },
  { id: 7, roomId: 102, type: "group", availability: true },
  { id: 8, roomId: 102, type: "group", availability: false },
  { id: 9, roomId: 201, type: "single", availability: true },
  { id: 10, roomId: 201, type: "single", availability: false },
  { id: 11, roomId: 201, type: "single", availability: true },
  { id: 12, roomId: 201, type: "single", availability: false },
  { id: 13, roomId: 202, type: "single", availability: true },
  { id: 14, roomId: 202, type: "single", availability: false },
  { id: 15, roomId: 202, type: "single", availability: true },
  { id: 16, roomId: 202, type: "single", availability: false },
];

const lockerData = [
  { id: 1, availability: true },
  { id: 2, availability: false },
  { id: 3, availability: true },
  { id: 4, availability: false },
  { id: 5, availability: true },
  { id: 6, availability: false },
  { id: 7, availability: true },
  { id: 8, availability: false },
  { id: 9, availability: true },
  { id: 10, availability: false },
  { id: 11, availability: true },
  { id: 12, availability: false },
  { id: 13, availability: true },
  { id: 14, availability: false },
  { id: 15, availability: true },
  { id: 16, availability: false },
];

export default function Home() {
  const getSeatMapElement = (seat) => {
    // Seat ID is S:id for single, G:id for group
    const prefix = seat.type === "single" ? "S" : "G";
    const displayId = `${prefix}${seat.id}`;
    const isOccupied = !seat.availability;

    const bgColor = isOccupied ? "bg-red-100" : "bg-green-100";
    const textColor = isOccupied ? "text-red-800" : "text-green-800";

    const handleClick = async () => {
      // check if occupied by fetch data

      // Redirect to booking page with seat ID

      window.location.href = `/dangky/seats/${displayId}`;
    };

    return (
      // Use a button for accessibility and clear click interaction
      <button
        type="button"
        key={seat.id} // Use the numerical ID as the key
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
            ? `${displayId} is occupied`
            : `Click to reserve ${displayId}`
        }
      >
        {displayId}
        <span className="text-xs font-normal opacity-70 mt-0.5">
          ({seat.type === "single" ? "Desk" : "Table"})
        </span>
      </button>
    );
  };
  const getLockerStatus = (lockerId) => {
    // this occupied status is from local data
    const isOccupied = !lockerData.find((locker) => locker.id === lockerId)
      ?.availability;

    const bgColor = isOccupied ? "bg-red-100" : "bg-green-100";
    const textColor = isOccupied ? "text-red-800" : "text-green-800";

    const handleClick = async () => {
      // check if occupied by fetch data before redirecting
      const isOccupied = await axios
        .get(`/lockers/${lockerId}/status`)
        .then((res) => {
          return !res.data.availability;
        });

      if (isOccupied) return;

      // Redirect to locker booking page
      const url = `/dangky/lockers/L${lockerId}`;
      window.location.href = url;
    };

    return (
      <button
        type="button"
        key={lockerId}
        onClick={handleClick}
        className={`w-10 h-10 aspect-square flex items-center justify-center text-sm font-bold rounded-lg shadow-md hover:shadow-lg transition-all duration-200
                          ${bgColor} ${textColor}
                          ${
                            isOccupied
                              ? "cursor-not-allowed opacity-70"
                              : "hover:bg-green-200 active:shadow-inner"
                          }`}
        disabled={isOccupied}
        title={isOccupied ? "Locker is currently occupied" : "Click to reserve"}
      >
        {`L${lockerId}`}
      </button>
    );
  };
<<<<<<< Updated upstream
<<<<<<< Updated upstream

  useEffect(() => {
    // navigate to login if no access token
    if (!localStorage.getItem("accessToken")) {
      window.location.href = "/auth/signin";
    }
  }, []);
=======
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes
  useEffect(() => {
    // update table every 1 minutes
    const interval = setInterval(() => {
      // TODO:
      // fetch updated data here if needed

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
            <div className="grid grid-cols-4 gap-3 p-4 border border-gray-200 rounded-lg">
              {lockerData.map((locker) => (
                <div key={locker.id}>{getLockerStatus(locker.id)}</div>
              ))}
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
              {/* 4. UPDATED: Use a 4-column grid for the seats within each card */}
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 p-4 border border-gray-200 rounded-lg bg-gray-50">
                {seatData
                  .filter((seat) => seat.roomId === room.id)
                  .map((seat) => getSeatMapElement(seat))}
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
