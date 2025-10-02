'use client'

import { ProductType } from '@/interfaces/products'
import Image from 'next/image'
import { FC, useState } from 'react'

interface Props {
	product: ProductType
	fill?: boolean
	width?: number
	height?: number
}

const CustomImage: FC<Props> = ({ product, fill = false, width, height }) => {
	const [isLoading, setIsLoading] = useState(true)

	return (
		<>
			{fill ? (
				<Image
					src={product.image}
					alt={product.title}
					fill={fill}
					width={fill ? undefined : width}
					height={fill ? undefined : height}
					sizes={
						fill
							? '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
							: undefined
					}
					className={`object-contain duration-700 ease-in-out group-hover:opacity-75 ${
						isLoading
							? 'scale-110 blur-2xl grayscale'
							: 'scale-100 blur-0 grayscale-0'
					}`}
					onLoad={() => setIsLoading(false)}
				/>
			) : (
				<Image
					src={product.image}
					alt={product.title}
					width={400}
					height={1000}
					sizes={
						fill
							? '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
							: undefined
					}
					className={`object-contain duration-700 ease-in-out group-hover:opacity-75 ${
						isLoading
							? 'scale-110 blur-2xl grayscale'
							: 'scale-100 blur-0 grayscale-0'
					}`}
					onLoad={() => setIsLoading(false)}
				/>
			)}
		</>
	)
}

export default CustomImage
