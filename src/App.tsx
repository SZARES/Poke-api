import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="w-[1126px] max-w-full min-h-screen mx-auto border-x border-border-main flex flex-col box-border text-center bg-bg-main text-text-main">
      <section className="flex flex-col gap-[18px] lg:gap-[25px] justify-center items-center flex-grow p-[32px_20px_24px] lg:p-0">
        <div className="relative w-[170px] h-[180px] mx-auto">
          <img src={heroImg} className="relative z-0 w-[170px] h-[179px] mx-auto" alt="" />
          <img
            src={reactLogo}
            className="absolute z-10 top-[34px] inset-x-0 h-7 mx-auto"
            style={{ transform: 'perspective(2000px) rotateZ(300deg) rotateX(44deg) rotateY(39deg) scale(1.4)' }}
            alt="React logo"
          />
          <img
            src={viteLogo}
            className="absolute z-0 top-[107px] inset-x-0 h-[26px] w-auto mx-auto"
            style={{ transform: 'perspective(2000px) rotateZ(300deg) rotateX(40deg) rotateY(39deg) scale(0.8)' }}
            alt="Vite logo"
          />
        </div>
        <div>
          <h1 className="text-text-title font-medium text-4xl lg:text-[56px] tracking-[-1.68px] my-5 lg:my-8">
            Get started
          </h1>
          <p className="m-0">
            Edit <code className="font-mono text-[15px] leading-[135%] px-2 py-1 bg-code-bg inline-flex rounded text-text-title">src/App.tsx</code> and save to test <code className="font-mono text-[15px] leading-[135%] px-2 py-1 bg-code-bg inline-flex rounded text-text-title">HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="text-base px-2.5 py-[5px] rounded-[5px] text-accent bg-accent-bg border-2 border-transparent transition-[border-color] duration-300 mb-6 hover:border-accent-border focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 cursor-pointer"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="relative w-full before:content-[''] before:absolute before:top-[-4.5px] before:border-[5px] before:border-transparent before:left-0 before:border-l-border-main after:content-[''] after:absolute after:top-[-4.5px] after:border-[5px] after:border-transparent after:right-0 after:border-r-border-main"></div>

      <section className="flex flex-col lg:flex-row border-t border-border-main text-center lg:text-left">
        <div id="docs" className="flex-1 p-[24px_20px] lg:p-8 border-b lg:border-b-0 lg:border-r border-border-main">
          <svg className="mb-4 w-[22px] h-[22px] text-text-main" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2 className="text-text-title font-medium text-2xl lg:text-2xl leading-[118%] tracking-[-0.24px] mb-2">
            Documentation
          </h2>
          <p className="m-0">Your questions, answered</p>
          <ul className="list-none p-0 flex gap-2 mt-5 lg:mt-8 flex-wrap justify-center lg:justify-start">
            <li className="flex-[1_1_calc(50%-8px)] lg:flex-none">
              <a
                href="https://vite.dev/"
                target="_blank"
                className="text-text-title text-base rounded-md bg-social-bg flex items-center gap-2 p-[6px_12px] no-underline transition-[box-shadow] duration-300 hover:shadow-brand w-full lg:w-auto justify-center lg:justify-start box-border"
                rel="noreferrer"
              >
                <img className="h-[18px] w-auto" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li className="flex-[1_1_calc(50%-8px)] lg:flex-none">
              <a
                href="https://react.dev/"
                target="_blank"
                className="text-text-title text-base rounded-md bg-social-bg flex items-center gap-2 p-[6px_12px] no-underline transition-[box-shadow] duration-300 hover:shadow-brand w-full lg:w-auto justify-center lg:justify-start box-border"
                rel="noreferrer"
              >
                <img className="h-[18px] w-[18px]" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social" className="flex-1 p-[24px_20px] lg:p-8">
          <svg className="mb-4 w-[22px] h-[22px] text-text-main" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2 className="text-text-title font-medium text-2xl lg:text-2xl leading-[118%] tracking-[-0.24px] mb-2">
            Connect with us
          </h2>
          <p className="m-0">Join the Vite community</p>
          <ul className="list-none p-0 flex gap-2 mt-5 lg:mt-8 flex-wrap justify-center lg:justify-start">
            <li className="flex-[1_1_calc(50%-8px)] lg:flex-none">
              <a
                href="https://github.com/vitejs/vite"
                target="_blank"
                className="text-text-title text-base rounded-md bg-social-bg flex items-center gap-2 p-[6px_12px] no-underline transition-[box-shadow] duration-300 hover:shadow-brand w-full lg:w-auto justify-center lg:justify-start box-border"
                rel="noreferrer"
              >
                <svg
                  className="h-[18px] w-[18px] dark:invert dark:brightness-200 text-text-title"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li className="flex-[1_1_calc(50%-8px)] lg:flex-none">
              <a
                href="https://chat.vite.dev/"
                target="_blank"
                className="text-text-title text-base rounded-md bg-social-bg flex items-center gap-2 p-[6px_12px] no-underline transition-[box-shadow] duration-300 hover:shadow-brand w-full lg:w-auto justify-center lg:justify-start box-border"
                rel="noreferrer"
              >
                <svg
                  className="h-[18px] w-[18px] dark:invert dark:brightness-200 text-text-title"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li className="flex-[1_1_calc(50%-8px)] lg:flex-none">
              <a
                href="https://x.com/vite_js"
                target="_blank"
                className="text-text-title text-base rounded-md bg-social-bg flex items-center gap-2 p-[6px_12px] no-underline transition-[box-shadow] duration-300 hover:shadow-brand w-full lg:w-auto justify-center lg:justify-start box-border"
                rel="noreferrer"
              >
                <svg
                  className="h-[18px] w-[18px] dark:invert dark:brightness-200 text-text-title"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li className="flex-[1_1_calc(50%-8px)] lg:flex-none">
              <a
                href="https://bsky.app/profile/vite.dev"
                target="_blank"
                className="text-text-title text-base rounded-md bg-social-bg flex items-center gap-2 p-[6px_12px] no-underline transition-[box-shadow] duration-300 hover:shadow-brand w-full lg:w-auto justify-center lg:justify-start box-border"
                rel="noreferrer"
              >
                <svg
                  className="h-[18px] w-[18px] dark:invert dark:brightness-200 text-text-title"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="relative w-full before:content-[''] before:absolute before:top-[-4.5px] before:border-[5px] before:border-transparent before:left-0 before:border-l-border-main after:content-[''] after:absolute after:top-[-4.5px] after:border-[5px] after:border-transparent after:right-0 after:border-r-border-main"></div>
      <section className="h-12 lg:h-[88px] border-t border-border-main"></section>
    </div>
  )
}

export default App
