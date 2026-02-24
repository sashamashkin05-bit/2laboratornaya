import Link from 'next/link';

export default async function CommentsPage({ params }: { params: Promise<{ id: string }> }) {
  // Корректно обрабатываем динамический параметр id [cite: 155]
  const { id } = await params;

  return (
    <main>
      <h1>Раздел комментариев</h1>
      {/* Отображаем идентификатор и текст по заданию [cite: 156] */}
      <p>Комментарии для продукта с ID: <strong>{id}</strong></p>
      
      <div style={{ border: '1px solid #ccc', padding: '10px', marginTop: '10px' }}>
        <p>Здесь будут отображаться отзывы пользователей...</p>
      </div>

      <footer style={{ marginTop: '20px' }}>
        <Link href={`/products/${id}`}>Назад к продукту</Link>
      </footer>
    </main>
  );
}
