'use client'

import { useLinkStatus } from "next/link"

export default function LoadingIndicator() {
    const { pending } = useLinkStatus();
    return (
        <span 
            aria-hidden="true" 
            className={pending ? "link-hint is-pending" : "link-hint"}
            // aria-hidden
            // className={`link-hint ${pending? 'is-pending':''}`}
        />
    )
}