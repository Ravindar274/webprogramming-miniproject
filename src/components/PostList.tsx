import { type Post } from "../data/posts";
import PostCard from "./PostCard";
import styles from "../styles/PostList.module.css";

type Props = {
  posts: Post[];
  onSelect: (post: Post) => void;
};

export default function PostList({ posts, onSelect }: Props) {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Recent Posts</h3>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} onSelect={onSelect} />
      ))}
    </div>
  );
}
