import Link from "next/link"

export interface CategoryInterface {
    slug: string,
    name: string,
    url: string
}

export default function CategoryProductComponent( {slug,name,url}:CategoryInterface ) {
    return (

        <section className="container border p-4">
            <h1>Category Slug: {slug} </h1>
            <h2>Category Name: {name} </h2>
            <Link href={url} className="text-wrap text-blue-600"> {url} </Link>
        </section>

    )
}