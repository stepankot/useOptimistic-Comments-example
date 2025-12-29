export default function CommentFieldSection({
	submitAction,
	isPending,
	formRef
}) {
	return (
		<div className="comment-area">
			<form
				action={submitAction}
				ref={formRef}
			>
				<textarea
					name="message"
					placeholder="Напишите комментарий"
					required
				></textarea>
				<button disabled={isPending}>
					{isPending ? 'Отправка...' : 'Отправить'}
				</button>
			</form>
		</div>
	)
}
