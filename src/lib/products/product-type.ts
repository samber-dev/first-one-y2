export interface ProductResponseType {
  id?: number,
  category?: string,
  images: string[] | [""],
  title: string,
  description: string,
  price: number
}