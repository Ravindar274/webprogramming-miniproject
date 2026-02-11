import { useEffect, useState } from "react";

// Import CSS module
import styles from "@/styles/App.module.css";

import { Post, posts } from "@/data/posts";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PostList from "@/components/PostList";
import CategoryList from "@/components/CategoryList";
import PostDetail from "@/components/PostDetail";
import CommentList from "@/components/CommentList";
import CommentForm from "@/components/CommentForm";
import { BlogComment } from "@/data/BlogComment";

export default function App() {
const [postList, setPostList] = useState<Post[]>([]);
const [selectedPost, setSelectedPost] = useState<Post | null>(null);
const [loading, setLoading] = useState(true);

  // const [postList] = useState<Post[]>(posts);
  // const [selectedPost, setSelectedPost] = useState<Post>(posts[0]);
  const categories = [...new Set(postList.map((p) => p.category))];
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const filteredPosts = selectedCategory
  ? postList.filter((p) => p.category === selectedCategory)
  : postList;

  const [comments, setComments] = useState<Record<number, BlogComment[]>>({});

  const addComment = (postId: number, comment: BlogComment) => {
    setComments((prev) => ({
      ...prev,
      [postId]: [...(prev[postId] || []), comment],
    }));
  };


  useEffect(() => {
  fetch("https://jsonplaceholder.typicode.com/posts")
    .then((res) => res.json())
    .then((data) => {
      const mappedPosts: Post[] = data.slice(0, 10).map((p: any) => ({
        id: p.id,
        title: p.title,
        excerpt: p.body.substring(0, 80) + "...",
        content: p.body,
        category: "General",
        date: "2024-03-01",
        imageUrl: "/images/post1.jpg",
      }));

      setPostList(mappedPosts);
      setSelectedPost(mappedPosts[0]);
      setLoading(false);
    });
}, []);

  return (
    <div>
      <Navbar />
      <Hero />
      
      <main className={styles.layout}>
        <section className={styles.left}>
          <CategoryList
              categories={categories}
              onSelectCategory={setSelectedCategory}/>

          {loading ? (
              <p>Loading posts...</p>
            ) : (
              <PostList posts={filteredPosts} onSelect={setSelectedPost} />
            )}

        
        </section>

        <section className={styles.right}>
       
          {selectedPost && <PostDetail post={selectedPost} />}
          {selectedPost && (
              <CommentList comments={comments[selectedPost.id] || []} />
            )}

          {selectedPost && (
            <CommentForm
              postId={selectedPost.id}
              onAddComment={addComment}
            />
          )}

        </section>
      </main>
    </div>
  );
}
