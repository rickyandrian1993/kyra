'use client'

import Image from 'next/image'
import { useState } from 'react'
import Pagination from './Pagination'

export type ColumnType<T> = {
  key: keyof T
  header: string
}

type PaginatedTableType<T> = {
  data: T[]
  columns: ReadonlyArray<ColumnType<T>>
  itemsPerPage?: number
}

export default function PaginatedTable<T extends { id: string | number }>({
  data,
  columns,
  itemsPerPage = 5
}: PaginatedTableType<T>) {
  const [page, setPage] = useState(0)
  const totalPages = Math.ceil(data.length / itemsPerPage)
  const startIndex = page * itemsPerPage
  const currentData = data.slice(startIndex, startIndex + itemsPerPage)

  return (
    <div className="w-full overflow-x-auto">
      <table className="min-w-full border border-gray-200 rounded-lg">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            {columns.map((col) => (
              <th
                key={String(col.key)}
                className="text-left px-4 py-2 border-b border-gray-200"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {currentData.map((row) => (
            <tr key={row.id} className="hover:bg-gray-50">
              {columns.map((col) => (
                <td
                  key={String(col.key)}
                  className="px-4 py-2 border-b border-gray-200"
                >
                  {col.key === 'image_url' &&
                  typeof row[col.key] === 'string' ? (
                    <div className="relative w-20 h-20">
                      <Image
                        src={row[col.key] as string}
                        alt="Product Image"
                        fill
                        sizes="(max-width: 768px) 100vw, 200px"
                        className="object-cover rounded"
                        priority
                      />
                    </div>
                  ) : (
                    String(row[col.key] ?? '')
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="my-4">
        <Pagination
          page={page}
          totalPages={totalPages}
          handleNext={() => setPage((p) => Math.min(p + 1, totalPages - 1))}
          handlePrev={() => setPage((p) => Math.max(p - 1, 0))}
        />
      </div>
    </div>
  )
}
