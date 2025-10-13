'use client'

import PaginatedTable, { ColumnType } from '@/components/Table'
import { useDebounce } from '@/hooks/useDebounce'
import { useProducts } from '@/hooks/useProducts'
import { Product } from '@/types/product'
import { useState } from 'react'

export default function ProductTable() {
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 1000)
  const { products, loading, totalCount, ITEMS_PER_PAGE } = useProducts(
    debouncedSearch,
    page
  )
  console.log('products', products)

  const columns: ColumnType<Product>[] = [
    { key: 'name', header: 'Product Name' },
    { key: 'link', header: 'Link' },
    { key: 'image_url', header: 'Image' }
  ] as const

  return (
    <PaginatedTable<Product>
      data={products}
      columns={columns}
      itemsPerPage={3}
    />
  )
}
