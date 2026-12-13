import { notFound } from "next/navigation";
import {
  AlertDialog,
  AlertDialogContent,
} from "@/components/ui/alert-dialog";

import { ProductDetailComponent } from "@/components/products/detail/ProductDetailComponent";
import { Suspense } from "react";

const API = process.env.DUMMY_API_URL;

export default async function ProductsDetailPage(
  {params} : {params: Promise<{ id: string[] }>; }
){
  const { id: idSegments } = await params;
  const id = idSegments?.[0] ?? "";

 
  const res = await fetch(
    `${API}/products/${encodeURIComponent(id)}`
  );

 
  if (!res.ok) {
    notFound();
  }

  const getSingleProduct = res.json();

//   .catch(error => error)

  return (
    <Suspense fallback={<h1>Loading...</h1>}>
        <AlertDialog open>
            <AlertDialogContent>
                <ProductDetailComponent product={getSingleProduct} n={1}/>
            </AlertDialogContent>
        </AlertDialog>
    </Suspense> 
  )
}