import React from 'react'
import Link from "next/link"
const page = () => {
  return (
    <div>
      <Link href="/Server">page 1</Link>
      <Link href="/client">page 2</Link>
    </div>
  )
}

export default page