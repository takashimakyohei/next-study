import Link from "next/link";

export default function TodoPage() {
  return (
      <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
        <header className="flex flex-col gap-4 row-start-1">
          <Link href="/">
            Homeへ
          </Link>
        </header>
        <h1>TODOアプリ</h1>
      </div>
  )
}