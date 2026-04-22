export default function BlogCover({ blog, className = '' }) {
  if (blog.coverImage) {
    return (
      <img
        src={blog.coverImage}
        alt=""
        className={`w-full object-cover ${className}`}
      />
    );
  }

  return <div className={`w-full ${className}`} style={{ background: blog.coverColor || '#475569' }} />;
}
