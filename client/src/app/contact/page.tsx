"use client";

import Link from "next/dist/client/link";
import Image from "next/image";
import axios from "axios";
import { useContext, useState } from "react";
import { Input } from "../components/Input";
import { Card } from "../components/Card";

export default function Home() {
  return (
    <Card title="Contact" width="w-full max-w-2xl">
      <div className="text-center text-gray-600">
        Contact Page - Coming Soon!
      </div>
    </Card>
  );
}
