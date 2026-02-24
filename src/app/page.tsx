import Link from 'next/link';

export default function Home() {
  return (
    <main>
      <h1>Лабораторная работа №2</h1>
      <Link href="/products">Перейти к списку продуктов</Link>
    </main>
  );
}