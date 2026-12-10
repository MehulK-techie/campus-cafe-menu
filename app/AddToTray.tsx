// TODO Task 5: decide which components in app/ need the browser (see Task 5 in the brief).
"use client";
"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
export interface Item {
  slug: string;
  name: string;
  category: string;
  image: string;
  description: string;
}

type Props = { name: string };

export default function AddToTray({ name }: Props) {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Add {name} ({count} in tray)
    </button>
  );
}
