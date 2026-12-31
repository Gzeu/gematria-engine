import React from 'react';
import Link from 'next/link';
import s from '../styles/Logo.module.css';

export default function Logo() {
  return (
    <Link href="/" className={s.wrap} aria-label="Gematria Home">
      <span className={s.mark} aria-hidden="true">ℵ</span>
      <span className={s.text} aria-hidden="true">Gematria</span>
    </Link>
  );
}
