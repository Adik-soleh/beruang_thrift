import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { collections } from '@/data/collections'
import { products } from '@/data/products'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CollectionDetail from '@/components/CollectionDetail'

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const collection = collections.find((c) => c.slug === params.slug)
  if (!collection) return {}
  return {
    title: `${collection.title} — Beruang Thrift`,
    description: collection.heroDescription,
  }
}

export default function CollectionPage({
  params,
}: {
  params: { slug: string }
}) {
  const collection = collections.find((c) => c.slug === params.slug)
  if (!collection) notFound()

  const collectionProducts = products.filter(
    (p) => p.collection === params.slug
  )

  return (
    <>
      <Navbar />
      <CollectionDetail collection={collection} products={collectionProducts} />
      <Footer />
    </>
  )
}
