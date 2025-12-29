import { useState, useRef } from 'react'
import { useActionState, useOptimistic } from 'react'
import CommentSection from './components/CommentSection'
import PostComponents from './components/postComponents'

const mockComments = [{ message: 'Очень курто!' }, { message: 'Потрясающе!' }]

function App() {
	const [comments, setComments] = useState(mockComments)
	const [error, setError] = useState(null)
	const formRef = useRef(null)

	const sendData = async (prevState, formData) => {
		const text = formData.get('message')
		formRef.current.reset()
		setOptimisticComment(text)
		try {
			await new Promise(resolve => setTimeout(resolve, 1000))
			setComments(prev => [...prev, { message: text, optimistic: false }])
			setError(null)
			console.log('Данные отправлены')
		} catch (error) {
			setError('Ошибка отправки сообщений, повторите попытку.')
		}
	}
	//Незнаю почему, но без _ не корректно посдтавляется
	const [_, submitAction, isPending] = useActionState(sendData, comments)
	const [optimisticComment, setOptimisticComment] = useOptimistic(
		comments,
		(state, newComment) => [...state, { message: newComment, optimistic: true }]
	)

	return (
		<div className="page">
			<PostComponents />
			<CommentSection
				submitAction={submitAction}
				comments={optimisticComment}
				isPending={isPending}
				formRef={formRef}
			/>
			<p className="error">{error ? error : ''}</p>
		</div>
	)
}

export default App
