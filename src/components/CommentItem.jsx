export function CommentItem({ message, optimistic }) {
	return (
		<li className={`comment ${optimistic ? 'comment--optimistic' : ''}`}>
			<p className="comment__text">{message}</p>
		</li>
	)
}
