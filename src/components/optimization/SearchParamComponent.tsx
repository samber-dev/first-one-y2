// 'use client'

// import { useSearchParams } from "next/navigation"
// import useSWR from 'swr'
// import { ProductCardComponent } from "../products/ProductCardComponent";
// import { ProductResponseType } from "@/lib/products/product-type";

// const fetcher = (url:string) => fetch(url)
// .then(data => data.json())
// .then(data => data)
// .catch(error => error)

// type ProductIdType = {
//     productId: number[]
// }

// export default function SearchParamComponent({productId}:ProductIdType) {

//   const param = useSearchParams();
//   const searchparam = param.get('category');

//   // useSWR
//   const {data,isLoading,error} = useSWR(`${process.env.NEXT_PUBLIC_DUMMY_API_URL}/products/category/${searchparam}`,fetcher)

//   if(isLoading) return <h1>Loading...</h1>
//   if(!data || error) return <h1>Error...</h1>

//   console.log(`==> data: `, data.products)
//   console.log(`Product ID: `, productId[0])

//   return (  
//     <div className="container flex gap-4">
//         {
//             data.products.map(({id,images,title,description,price}:ProductResponseType)=>{console.log(`ID product`,id)
//                 return (
//                     <section key={id}>
//                         {
//                             id == productId[0] ? null : (
//                                 <ProductCardComponent  
//                                 key={id}
//                                 images={images}
//                                 title={title}
//                                 description={description}
//                                 price={price}/>
//                             )
//                         }   
//                     </section>
//                 )
//             })
//         }
//     </div>
//   )
// }



'use client';

import { useSearchParams } from 'next/navigation';
import useSWR from 'swr';
import { ProductCardComponent } from '../products/ProductCardComponent';
import { ProductResponseType } from '@/lib/products/product-type';

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  return res.json();
};

type ProductIdType = {
  productId: number[];
};

export default function SearchParamComponent({ productId }: ProductIdType) {
  const param = useSearchParams();
  const searchparam = param.get('category');
  const currentId = productId[0];
  const baseUrl = process.env.NEXT_PUBLIC_DUMMY_API_URL;

  // Only fetch the single product if ?category= isn't in the URL
  const {
    data: singleProduct,
    isLoading: isSingleLoading,
    error: singleError,
  } = useSWR(
    !searchparam && currentId && baseUrl ? `${baseUrl}/products/${currentId}` : null,
    fetcher
  );

  const activeCategory = searchparam || singleProduct?.category;

  const {
    data,
    isLoading: isCategoryLoading,
    error: categoryError,
  } = useSWR(
    activeCategory && baseUrl
      ? `${baseUrl}/products/category/${encodeURIComponent(activeCategory)}`
      : null,
    fetcher
  );

  if (isSingleLoading || isCategoryLoading) return <h1>Loading...</h1>;
  if (singleError || categoryError || !data?.products) return <h1>Error...</h1>;

  const relatedProducts = (data.products as ProductResponseType[]).filter(
    (item) => item.id !== currentId
  );

  return (
    <div className="container flex gap-4 overflow-x-auto pb-2">
      {relatedProducts.map(({ id, images, title, description, price }) => (
        <ProductCardComponent
          key={id}
          images={images}
          title={title}
          description={description}
          price={price}
        />
      ))}
    </div>
  );
}