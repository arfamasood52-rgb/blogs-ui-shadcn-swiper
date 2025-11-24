"use client"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import React from 'react'
export default function page() {
    const router = useRouter();
  return (
    <div className='flex flex-col justify-center items-center min-h-screen gap-3 bg-amber-200 '>
      <h1 className="text-2xl font-bold">Explore Our Blogs</h1>
      <Button onClick={() => router.push("/blogs")}>Explore</Button>
    </div>
  )
}
