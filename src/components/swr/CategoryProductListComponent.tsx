"use client"

import useSWR from 'swr'
import CategoryProductComponent, { CategoryInterface } from './CategoryProductComponent'

const fetcher = (arg:string) => fetch(arg)
.then((data) => data.json())
.then(data => data)
.catch(error => error);

export default function CategoryProductListComponent() {
    // useSWR to fetch data from api
    // endpoint api, promise
    const {data,error,isLoading} = useSWR<CategoryInterface[]>(`${process.env.NEXT_PUBLIC_DUMMY_API_URL}/products/categories`,fetcher)

    // state of promise
    // pending=isLoading, resolve=data, rejected=error

    // handle error and loading
    if(error) return <div>Failed to load</div>
    if(isLoading || !data) return <div>Loading...</div>

    return (

        <section className='container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 p-4'>
            {
                data.map( ({slug,name,url}:CategoryInterface) => (
                        <CategoryProductComponent key={slug} slug={slug} name={name} url={url}/>
                    )
                )
            }
        </section>

    )
}
