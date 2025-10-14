import { ProductType } from '@/types/product'
import Image from 'next/image'
import Link from 'next/link'

interface ProductCardProps {
  product: ProductType
}

export default function ProductCard({ product }: ProductCardProps) {
  const { name, link, image_url } = product

  return (
    <Link
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md hover:scale-[0.98] transition-all duration-200"
    >
      <div className="relative w-full aspect-[3/4]">
        <Image
          src={image_url}
          alt={name}
          fill
          sizes="{max-width: 768px} 100vw, 300px"
          className="object-cover"
          placeholder="blur"
          blurDataURL="https://placehold.co/400"
        />
      </div>

      <div className="p-3 space-y-2">
        <h3 className="text-sm font-medium text-gray-800 line-clamp2">
          {name}
        </h3>
      </div>
    </Link>
  )
}
