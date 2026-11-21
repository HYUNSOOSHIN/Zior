import { useEffect } from "react"

export const timeForToday = (value) => {
  const today = new Date()
  const timeValue = new Date(value)

  const betweenTime = Math.floor((today.getTime() - timeValue.getTime()) / 1000 / 60)
  if (betweenTime < 1) return "방금전"
  if (betweenTime < 60) {
    return `${betweenTime}분전`
  }

  const betweenTimeHour = Math.floor(betweenTime / 60)
  if (betweenTimeHour < 24) {
    return `${betweenTimeHour}시간전`
  }

  return `${timeValue.getFullYear()}.${timeValue.getMonth() + 1}.${timeValue.getDate()}`

  //   const betweenTimeDay = Math.floor(betweenTime / 60 / 24)
  //   if (betweenTimeDay < 365) {
  //     return `${betweenTimeDay}일전`
  //   }

  //   return `${Math.floor(betweenTimeDay / 365)}년전`
}

// trim
export const trim = (text) => {
  if (typeof text != "string") return text
  return text.replace(/ /gi, "")
}

// 관리자 화면 표시용. 실제 권한은 Firebase 규칙이 관리자 uid로 판단한다
export const isAdmin = (user) => !!user?.uid && user.uid === process.env.REACT_APP_ADMIN_UID

// DB에서 온 링크는 https만 허용 (javascript: 등 차단)
export const safeUrl = (url) => (typeof url === "string" && /^https:\/\//i.test(url) ? url : undefined)

// 페이지별 document.title 설정 (클라이언트 렌더링 앱이라 라우트마다 직접 지정)
export const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title
  }, [title])
}
