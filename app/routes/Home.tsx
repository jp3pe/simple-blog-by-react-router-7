import type { Route } from "./+types/Home";
import type { Post } from "~/data/data";
import { getPosts } from "~/data/data";
import { Link, useLoaderData } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export async function loader() {
  const posts: Post[] = await getPosts();

  return { posts };
}

export default function Home() {
  const { posts } = useLoaderData();

  return (
    <div>
      <h2>블로그 글 목록</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {posts.map((post: Post) => (
          <li
            key={post.id}
            style={{
              marginBottom: "10px",
              border: "1px solid #eee",
              padding: "10px",
            }}
          >
            {/* 글 제목을 클릭하면 상세 페이지로 이동 (아직 상세 페이지는 안 만듦) */}
            <Link
              to={`/posts/${post.id}`}
              style={{
                textDecoration: "none",
                color: "black",
                fontWeight: "bold",
              }}
            >
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
