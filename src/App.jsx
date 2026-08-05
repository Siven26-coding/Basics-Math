import { useState } from 'react'

const App = () => {
  const [count, setCount] = useState(0)

  const increase = () => setCount((value) => value + 1)
  const decrease = () => setCount((value) => value - 1)

  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50 via-sky-50 to-amber-50 px-6 py-10 text-slate-800">
      <div className="mx-auto flex max-w-md flex-col items-center rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)] backdrop-blur md:p-10">
        <div className="mb-6 inline-flex items-center rounded-full bg-rose-100 px-4 py-1 text-sm font-medium text-rose-700">
          Basic Math Counter
        </div>

        <h1 className="mb-4 text-center text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
          Count with Me
        </h1>

        <p className="mb-8 text-center text-sm text-slate-600 md:text-base">
          Tap the buttons to increase or decrease the number in a soft, modern card.
        </p>

        <div className="mb-8 flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-sky-200 via-rose-100 to-amber-100 text-5xl font-bold text-slate-800 shadow-inner shadow-white/60">
          {count}
        </div>

        <div className="flex w-full gap-4">
          <button
            onClick={decrease}
            className="flex-1 rounded-2xl bg-slate-900 px-4 py-3 text-lg font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-700"
          >
            Decrement
          </button>
          <button
            onClick={increase}
            className="flex-1 rounded-2xl bg-rose-500 px-4 py-3 text-lg font-semibold text-white transition hover:-translate-y-0.5 hover:bg-rose-600"
          >
            Increment
          </button>
        </div>
      </div>
    </main>
  )
}

export default App
