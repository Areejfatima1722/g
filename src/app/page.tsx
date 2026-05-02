"use client";
import { useState } from "react";

type PageType = "home" | "feed" | "profile" | "messages" | "contact";

export default function Page() {
  const [page, setPage] = useState<PageType>("home");

  const img: Record<PageType, string> = {
    home: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    feed: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    profile: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    messages: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
    contact: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2",
  };

  return (
    <div className="min-h-screen flex flex-col bg-blue-100">
      <nav className="flex justify-between p-4 bg-blue-600 text-white">
        <h1>Social App</h1>
        <div className="flex gap-6">
          {(["home","feed","profile","messages","contact"] as PageType[]).map(p=>(
            <button key={p} onClick={()=>setPage(p)}>{p}</button>
          ))}
        </div>
      </nav>

      <div className="flex-1 p-6">
        <img src={img[page]} className="rounded"/>
      </div>

      <footer className="text-center p-4 bg-blue-600 text-white mt-auto">© 2026</footer>
    </div>
  );
}