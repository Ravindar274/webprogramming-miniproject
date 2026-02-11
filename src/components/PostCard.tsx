import { type Post } from "../data/posts";
import styles from "../styles/PostCard.module.css";

type Props = {
  post: Post;
  onSelect: (post: Post) => void;
};

export default function PostCard({ post, onSelect }: Props) {
  return (
    <div className={styles.card} onClick={() => onSelect(post)}>
      <h4>{post.title}</h4>
      <p>{post.excerpt}</p>
      <small>{post.date}</small>
    </div>
  );
}
