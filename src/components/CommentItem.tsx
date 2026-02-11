import { type BlogComment } from "../data/BlogComment";
import styles from "../styles/CommentItem.module.css";

export default function CommentItem({ comment }: { comment: BlogComment }) {
  return (
    <div className={styles.item}>
      <strong>{comment.name}</strong>
      <span className={styles.date}>{comment.date}</span>
      <p>{comment.text}</p>
    </div>
  );
}
