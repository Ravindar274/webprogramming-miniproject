import { useForm, SubmitHandler } from "react-hook-form";
import { BlogComment } from "../data/BlogComment";
import styles from "../styles/CommentForm.module.css";

type Props = {
  postId: number;
  onAddComment: (postId: number, comment: BlogComment) => void;
};

type FormValues = {
  name: string;
  text: string;
};

export default function CommentForm({ postId, onAddComment }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>();

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    const newComment: BlogComment = {
      id: Date.now(),
      name: data.name.trim(),
      text: data.text.trim(),
      date: new Date().toLocaleDateString(),
    };

    onAddComment(postId, newComment);
    reset(); 
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <h3>Add a Comment</h3>

    
      <input
        type="text"
        placeholder="Your Name"
        {...register("name", { required: "Name is required" })}
        className={styles.input}
      />
      {errors.name && <p className={styles.error}>{errors.name.message}</p>}

    
      <textarea
        placeholder="Your Comment"
        {...register("text", { required: "Comment is required" })}
        className={styles.textarea}
      />
      {errors.text && <p className={styles.error}>{errors.text.message}</p>}

      <button type="submit" className={styles.button}>
        Submit
      </button>
    </form>
  );
}
