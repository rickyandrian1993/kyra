'use client'

import { useDebounce } from '@/hooks/useDebounce'
import { useProducts } from '@/hooks/useProducts'
import { useState } from 'react'
import Loading from './ui/Loading'
import Pagination from './ui/Pagination'
import ProductCard from './ui/ProductCard'
import Search from './ui/Search'

export default function Product() {
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState('')

  const debouncedSearch = useDebounce(search, 1000)
  const { products, loading, totalCount, ITEMS_PER_PAGE } = useProducts(
    debouncedSearch,
    page
  )

  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE)

  return (
    <div className="mt-4">
      {/* Product Card Grid */}
      <Search
        search={search}
        onSearchChange={(val) => {
          setSearch(val)
          setPage(0)
        }}
      />

      {loading ? (
        <Loading />
      ) : (
        <div className="grid grid-cols-2 gap-4 md:gap-4 pt-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <Pagination
        page={page}
        totalPages={totalPages}
        handleNext={() => setPage((p) => Math.min(p + 1, totalPages - 1))}
        handlePrev={() => setPage((p) => Math.max(p - 1, 0))}
      />
    </div>
  )
}

