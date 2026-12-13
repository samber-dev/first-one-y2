'use client' //mark server component to client component 

import { use } from "react";
import Link from "next/link";
import { ProductResponseType } from "@/lib/products/product-type";
import { ProductCategoryCardComponent } from "./ProductCategoryCardComponent";


//
// import { use, useEffect, useState } from "react";
// import { ProductCardComponent } from "./ProductCardComponent";
// import { ProductResponseType } from "@/lib/products/product-type";
// import Link from "next/link";
// import { ProductCategoryCardComponent } from "./ProductCategoryCardComponent";
// // import { Link } from "next/link";

export default function ProductCategoryCardListComponent({
  products
}: {
  products: Promise<ProductResponseType[]>
}) {
  // it will get ready to response data from api
  const categories = use(products);

  return (
    <section className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 p-8 mx-auto">
      {
        categories.map(({ id, title, images, description, price }) => (
          <Link href={`/product/${id}`} key={id}>
            <ProductCategoryCardComponent
              images={images}
              title={title}
              description={description}
              price={price} />
          </Link>
        )
        )
      }
    </section>
  )
}