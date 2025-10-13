'use client'

import { affiliateLinks } from '@/data/affiliateLinks'
import { useDebounce } from '@/hooks/useDebounce'
import { useProducts } from '@/hooks/useProducts'
import { useState } from 'react'
import Pagination from './Pagination'
import Search from './Search'

const ITEMS_PER_PAGE = 6

export default function Product() {
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState('')

  const debouncedSearch = useDebounce(search, 1000)
  const { products, loading, totalCount, ITEMS_PER_PAGE } = useProducts(
    debouncedSearch,
    page
  )

  // 🔍 Apply search filter first
  const filteredLinks = affiliateLinks.filter((product) => {
    const name = `${product.category} | ${product.name}`

    return name.toLowerCase().includes(search.toLowerCase())
  })

  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE)

  // 🔁 Reset to page 0 when search changes
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
    setPage(0)
  }

  const handleProdcutClick = (url: string) => {
    window.open(url, '_blank')
  }

  // useEffect(() => {
  //   if (page >= totalPages) {
  //     setPage(0)
  //   }
  // }, [filteredLinks, page, totalPages])

  return (
    <div className="mt-4 flex flex-col items-center w-full gap-4">
      {/* Product Card Grid */}
      <Search onSearchChange={handleSearchChange} search={search} />
      <div className="grid grid-cols-2 gap-4 w-full">
        {/* {paginatedIcons.map((product, index) => (
          <button
            key={index}
            className="bg-[#ecebe8] rounded-xl shadow hover:shadow-lg p-4 flex flex-col items-center text-center transition-all duration-200 transform hover:scale-105 hover:cursor-pointer"
            onClick={() => handleProdcutClick(product.url)}
          >
            <Image
              src={product.image}
              alt={product.name}
              className="w-24 h-24 rounded-md object-cover mb-2"
            />
            <span className="text-sm font-medium text-gray-700 hover:text-pink-500 transition line-clamp-2">
              {product.category} | {product.name}
            </span>
          </button>
        ))} */}
      </div>

      <Pagination
        page={page}
        totalPages={totalPages}
        handleNext={() => setPage((p) => Math.min(p + 1, totalPages - 1))}
        handlePrev={() => setPage((p) => Math.max(p - 1, 0))}
      />

      {/* Pagination Controls */}
      {/* {filteredLinks.length > ITEMS_PER_PAGE && (
        <div className="flex justify-center gap-4 w-full mt-3 px-4">
          <button
            onClick={handlePrev}
            disabled={page === 0}
            className={`text-sm px-4 py-1 rounded-lg transition ${
              page === 0
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            ◀ Prev
          </button>
          <button
            onClick={handleNext}
            disabled={page + 1 >= totalPages}
            className={`text-sm px-4 py-1 rounded-lg transition ${
              page + 1 >= totalPages
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Next ▶
          </button>
        </div>
      )} */}
    </div>
  )
}

