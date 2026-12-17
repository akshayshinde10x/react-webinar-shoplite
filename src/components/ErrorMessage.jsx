function ErrorMessage({ text }) {
  return (
    <div className="max-w-md mx-auto my-20 text-center bg-red-50 text-red-700 rounded-xl p-6">
      <p className="font-semibold">Something went wrong</p>
      <p className="text-sm mt-1">{text}</p>
    </div>
  )
}

export default ErrorMessage
