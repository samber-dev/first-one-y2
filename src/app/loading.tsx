import Image from "next/image";

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Image
        src="/assets/loading.svg"
        alt="Loading..."
        width={120}
        height={120}
        unoptimized
      />
    </div>
  );
}