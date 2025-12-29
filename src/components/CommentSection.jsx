import CommentFieldSection from './CommentFieldSection'
import CommentList from './CommentList'

export default function CommentSection({
	submitAction,
	comments,
	isPending,
	formRef
}) {
	return (
		<section className="comment-section">
			<CommentList comments={comments} />
			<CommentFieldSection
				submitAction={submitAction}
				isPending={isPending}
				formRef={formRef}
			/>
		</section>
	)
}
