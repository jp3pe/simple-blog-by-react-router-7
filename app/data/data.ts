export interface Post {
  id: number;
  title: string;
  content: string;
}

// 블로그 글 데이터 (가짜 DB)
const posts: Post[] = [
  { id: 1, title: "React Router v7 시작하기", content: "React Router v7은 정말 강력합니다..." },
  { id: 2, title: "SPA란 무엇인가?", content: "Single Page Application의 약자로..." },
  { id: 3, title: "Loader와 Action 이해하기", content: "데이터 로딩과 폼 처리를 쉽게..." },
];

// 1. 모든 글 목록을 가져오는 함수 (나중에 Home에서 씀)
export async function getPosts(): Promise<Post[]> {
  // 실제 네트워크 요청처럼 흉내내기 위해 약간의 딜레이를 줌
  await new Promise((resolve) => setTimeout(resolve, 500)); 
  return posts;
}

// 2. 특정 ID의 글 하나만 가져오는 함수 (나중에 상세 페이지에서 씀)
export async function getPost(id: number) {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return posts.find((post) => post.id === Number(id)); // ID가 일치하는 글 찾기
}