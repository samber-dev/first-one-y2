import { columns, Products } from "./columns"
import { DataTable } from "./data-table"

async function getData(): Promise<Products[]> {
  // Fetch data from API
    const response = await fetch(`${process.env.DUMMY_API_URL}/products`);
    const products = await response.json(); // convert json -> json object
    console.log(`> Product Response: `,products);
    return products.products;
}

export default async function DemoPage() {
  const data = await getData()

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  )
}