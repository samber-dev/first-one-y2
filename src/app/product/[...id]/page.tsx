import SearchParamComponent from "@/components/optimization/SearchParamComponent";
import { ProductDetailComponent } from "@/components/products/detail/ProductDetailComponent";
import { Suspense } from "react";

type ProductDetailPageProps = {
  params: Promise<{ id: string[] }>;
};

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  const productId = id.map(Number);
  // const productId = id[0];

  const getSingleProduct = fetch(
    `${process.env.DUMMY_API_URL}/products/${productId[0]}`
  )
    .then((res) => res.json())
    .then((product) => {
      console.log("Single data: ", product);
      return product;
    })
    .catch((error) => error);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <Suspense fallback={<h1>Loading ... </h1>}>
        <ProductDetailComponent product={getSingleProduct} n={2} />
      </Suspense>

      {/* Get Category by current product */}
      <h1 className="text-2xl font-bold mt-8 mb-4">Product Categories Recommend</h1>
      <SearchParamComponent productId={productId} />
    </main>
  );
}





// import { ProductDetailComponent } from "@/components/products/detail/ProductDetailComponent";
// // category card list, rendered under the product detail
// import ProductCategoryCardListComponent from "@/components/products/ProductCategoryCardListComponent";
// import CategoryProductListComponent from "@/components/swr/CategoryProductListComponent";
// import { Suspense } from "react";


// type ProductDetailPageProps = {
//   // catch-all route: /product/2 -> { id: ["2"] }
//   params: Promise<{ id: string[] }>;
// };

// // With `cacheComponents` enabled, `params` is runtime data. It must be read
// // inside a <Suspense> boundary, otherwise Next.js throws
// // "encountered runtime data during prerendering" for this route.
// async function ProductDetailContent({ params }: ProductDetailPageProps) {
//   const { id: idSegments } = await params;
//   const id = idSegments[0];

//   // single product
//   const getSingleProduct = fetch(`${process.env.DUMMY_API_URL}/products/${id}`)
//                             .then(data => data.json())

//   // products of the same category -> the category cards
//   const getCategoryProducts = getSingleProduct
//                             .then(product => fetch(`${process.env.DUMMY_API_URL}/products/category/${product.category}`))
//                             .then(data => data.json())
//                             .then(products => products.products)

//   return (
//     <>
//       <ProductDetailComponent product={getSingleProduct}/>
//       <ProductCategoryCardListComponent products={getCategoryProducts}/>

//       {/* All category data will display here */}
//       <h1 className="text-2xl">Products Categories</h1>
//       <CategoryProductListComponent/>
//     </>
//   );
// }

// export default function ProductDetailPage({ params }: ProductDetailPageProps) {
//   return (
//     <Suspense fallback={<h1>Loading...</h1>}>
//       <ProductDetailContent params={params}/>
//     </Suspense>
//   )
// }