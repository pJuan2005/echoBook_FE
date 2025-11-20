import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function Home() {
  const [msg, setMsg] = useState("Đang kết nối API...");

  useEffect(() => {
    api
      .get("/")
      .then((res) => setMsg(res.data))
      .catch((err) => {
        console.error(err);
        setMsg("Không kết nối được tới backend 😢");
      });
  }, []);

  return (
    <div className="p-6 flex flex-col items-center justify-center min-h-[70vh]">
      <h1 className="text-3xl font-bold mb-4">echoBook</h1>
      <p className="text-lg text-emerald-400 mb-2">{msg}</p>
      <p className="text-sm text-slate-400">
        Màn hình test kết nối giữa Frontend & Backend.
      </p>
    </div>
  );
}

