'use client'

import PaginatedTable, { ColumnType } from '@/components/ui/Table'
import { useDebounce } from '@/hooks/useDebounce'
import { useProducts } from '@/hooks/useProducts'
import { ProductType } from '@/types/product'
import { useState } from 'react'

export default function ProductTable() {
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 1000)
  const { products, loading, totalCount, ITEMS_PER_PAGE } = useProducts(
    debouncedSearch,
    page
  )

  const columns: ColumnType<ProductType>[] = [
    { key: 'name', header: 'Product Name' },
    { key: 'link', header: 'Link' },
    { key: 'image_url', header: 'Image' }
  ] as const

  return (
    <PaginatedTable<ProductType>
      data={products}
      columns={columns}
      itemsPerPage={3}
    />
  )
}
