import { type Post } from "../data/posts";
import styles from "../styles/PostDetail.module.css";

export default function PostDetail({ post }: { post: Post }) {
  return (
    <article className={styles.article}>
      <h2>{post.title}</h2>
      <p><em>{post.date}</em></p>
      <img
        src={post.imageUrl}
        alt={post.title}
        className={styles.image} 
      />
      <p>{post.content}</p>
    </article>
  );
}
