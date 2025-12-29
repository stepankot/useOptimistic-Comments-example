import { CommentItem } from './CommentItem'

export default function CommentList({ comments }) {
	return (
		<div className="comment-list">
			<ul>
				{comments &&
					comments.map((comment, index) => (
						<CommentItem
							key={index}
							message={comment.message}
							optimistic={comment.optimistic}
						/>
					))}
			</ul>
		</div>
	)
}
