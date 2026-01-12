export default function Table({ columns, data, renderRow }) {
  return (
    <table class="w-full border border-gray-200 bg-white">
      <thead class="bg-gray-100">
        <tr>
          {columns.map(col => (
            <th key={col} class="text-left p-2 text-sm font-medium border-b">
              {col}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map(item => renderRow(item))}
      </tbody>
    </table>
  );
}
