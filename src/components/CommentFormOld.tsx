import { useState } from "react";
import { type BlogComment } from "../data/BlogComment";
import styles from "../styles/CommentForm.module.css";

type Props = {
  postId: number;
  onAddComment: (postId: number, comment: BlogComment) => void;
};

export default function CommentForm({ postId, onAddComment }: Props) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: string[] = [];

    if (!name.trim()) errs.push("Name is required.");
    if (!text.trim()) errs.push("Comment is required.");


    if (errs.length > 0) {
      setErrors(errs);
      return;
    }

    const newComment: BlogComment = {
      id: Date.now(),
      name: name.trim(),
      text: text.trim(),
      date: new Date().toLocaleDateString(),
    };

    onAddComment(postId, newComment);

    setName("");
    setText("");
    setErrors([]);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h3>Add a Comment</h3>
      {errors.length > 0 && (
        <ul className={styles.errorList}>
          {errors.map((err, i) => (
            <li key={i} className={styles.error}>{err}</li>
          ))}
        </ul>
      )}

      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className={styles.input}
      />

      <textarea
        placeholder="Your Comment"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className={styles.textarea}
      />

      <button type="submit" className={styles.button}>Submit</button>
    </form>
  );
}
