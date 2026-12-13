import ProductPage from '@/app/product/page';
import { ProductDetailComponent } from '@/components/products/detail/ProductDetailComponent';
import ProductCategoryCardListComponent from '@/components/products/ProductCategoryCardListComponent';
import CategoryProductListComponent from '@/components/swr/CategoryProductListComponent';
import React, { Suspense } from 'react'

export default async function ProductSlot(){
    return (
        <ProductPage/>
      )
}