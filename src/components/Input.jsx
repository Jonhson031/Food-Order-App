export default function Input({ label, input, ...props }) {
  return (
    <div className="control">
      <label htmlFor={input}>{label}</label>
      <input name={input} id={input} type="text" {...props} required />
    </div>
  );
}
