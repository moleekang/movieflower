"use client"

import { signIn } from "next-auth/react"
import Link from "next/link"

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-cream px-4">
      <div className="w-full max-w-md">
        {/* Logo / Title */}
        <div className="text-center mb-10">
          <Link href="/" className="inline-block">
            <h1 className="font-display text-3xl text-charcoal italic">Movieflower</h1>
          </Link>
          <p className="mt-2 text-warm-gray text-sm">감동을 배달합니다</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-light-gray p-8">
          <h2 className="text-center text-lg font-semibold text-charcoal mb-6">
            로그인
          </h2>

          <div className="space-y-3">
            {/* Kakao Login */}
            <button
              onClick={() => signIn("kakao", { callbackUrl: "/" })}
              className="w-full flex items-center justify-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#FEE500", color: "#191919" }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M10 3C5.58172 3 2 5.79086 2 9.2C2 11.3894 3.43645 13.3128 5.60455 14.4099L4.67273 17.5529C4.60909 17.7733 4.86 17.9536 5.05364 17.8266L8.78909 15.2943C9.18545 15.3388 9.58909 15.3623 10 15.3623C14.4183 15.3623 18 12.5714 18 9.16232C18 5.79086 14.4183 3 10 3Z"
                  fill="#191919"
                />
              </svg>
              카카오 로그인
            </button>

            {/* Naver Login */}
            <button
              onClick={() => signIn("naver", { callbackUrl: "/" })}
              className="w-full flex items-center justify-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#03C75A" }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M13.5615 10.6712L6.14231 3H3V17H6.43846V9.32877L13.8577 17H17V3H13.5615V10.6712Z"
                  fill="white"
                />
              </svg>
              네이버 로그인
            </button>
          </div>

          <p className="mt-6 text-center text-xs text-warm-gray">
            로그인 시{" "}
            <span className="underline">이용약관</span> 및{" "}
            <span className="underline">개인정보처리방침</span>에 동의합니다.
          </p>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-sm text-warm-gray hover:text-charcoal transition-colors"
          >
            ← 홈으로 돌아가기
          </Link>
        </div>
      </div>
    </main>
  )
}
