import { NextResponse } from 'next/server'
import React from 'react'

export async function GET() {
  
    const response = await fetch(`${process.env.DUMMY_API_URL}/products/categories`)

    const responseData = await response.json();

    return NextResponse.json(responseData);

}