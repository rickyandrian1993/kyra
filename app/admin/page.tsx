'use client'

import { useState } from 'react'
import Authentication from './components/Authentication'
import FormProduct from './components/Form'
import ProductTable from './components/ProductTable'

export default function Admin() {
  const [isAuthentication, setIsAuthentication] = useState(false)

  return (
    <div className="flex flex-col gap-2 bg-[#f4e2d1]/20 backdrop-blur-md rounded-3xl p-6 w-full max-w-md text-center shadow-xl relative">
      {!isAuthentication ? (
        <Authentication setIsAuthentication={() => setIsAuthentication(true)} />
      ) : (
        <>
          <FormProduct />
          <ProductTable />
        </>
      )}

      {/* LIST PRODUCT */}
    </div>
  )
}
