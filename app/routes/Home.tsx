import type { Route } from "./+types/Home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <div>
      <h2>홈 페이지</h2>
      <p>환영합니다! 이곳은 블로그의 메인 화면입니다.</p>
    </div>
  );
}
