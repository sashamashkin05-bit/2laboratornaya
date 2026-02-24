import Link from 'next/link';

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  // Получаем id из параметров маршрута [cite: 124, 125]
  const { id } = await params;

  return (
    <main>
      <h1>Информационная страница продукта</h1>
      <p>Значение параметра ID из URL: <strong>{id}</strong></p>
      
      <nav style={{ marginTop: '20px' }}>
        <Link href={`/products/${id}/comments`}>Перейти к комментариям</Link>
        <br />
        <Link href="/products">Назад к списку</Link>
      </nav>
    </main>
  );
}