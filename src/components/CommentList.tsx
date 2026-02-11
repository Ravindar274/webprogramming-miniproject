import { type BlogComment } from "../data/BlogComment";
import CommentItem from "./CommentItem";
import styles from "../styles/CommentList.module.css";

type Props = {
  comments: BlogComment[];
};

export default function CommentList({ comments }: Props) {
  return (
    <div className={styles.box}>
      <h3>Comments</h3>

      {comments.length === 0 && <p>No comments yet.</p>}

      {comments.map((c) => (
        <CommentItem key={c.id} comment={c} />
      ))}
    </div>
  );
}
