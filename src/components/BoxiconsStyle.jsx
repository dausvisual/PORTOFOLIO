'use client';
import { useEffect, useRef } from 'react';

export default function BoxiconsStyle() {
  const stylesheet = useRef(null);

  useEffect(() => {
    if (stylesheet.current) stylesheet.current.media = 'all';
  }, []);

  return (
    <link
      rel="stylesheet"
      href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css"
      ref={stylesheet}
      media="print"
    />
  );
}
