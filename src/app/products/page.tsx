import Link from 'next/link';

export default function ProductsPage() {
  const productIds = [1, 2, 3]; // Пример списка ID

  return (
    <main>
      <h1>Список продуктов</h1>
      <ul>
        {productIds.map((id) => (
          <li key={id}>
            {/* Используем Link для перехода на динамический маршрут [cite: 109, 120] */}
            <Link href={`/products/${id}`}>Продукт {id}</Link>
          </li>
        ))}
      </ul>

      <hr />
      {/* Кнопка (ссылка) для возврата на главную страницу [/] */}
      <nav>
        <Link href="/">⬅ Вернуться на главную</Link>
      </nav>
    </main>
  );
}