import { useState } from 'react';



import ModalWin from '@/Components/Modal_win/ModalWin';
import filterData from '@/shared/temp/filterData.json';



import './app.css';


export const App = () => {
	const [isModalOpen, setIsModalOpen] = useState(false)


	const [draftFilters, setDraftFilters] = useState<Record<string, boolean>>({})


	const [SearchRequestFilter, setSearchRequestFilter] = useState<Record<string, boolean>>(
		{}
	)

	const openModal = () => setIsModalOpen(true)
	const closeModal = () => setIsModalOpen(false)

	const toggleDraftFilter = (id: string) => {
		setDraftFilters(prev => {
			const next = { ...prev }
			
			if (next[id]) {
				delete next[id]
			} else {
				next[id] = true
			}

			return next
		})
	}

	const clearDraft = () => {
		setDraftFilters({})
		setSearchRequestFilter({})
	}

	const applyDraftFilters = () => {
		setSearchRequestFilter(draftFilters)
		setIsModalOpen(false)
	}

	return (
		<section className="w-full h-dvh flex flex-col items-center justify-center gap-6">
			<h1 className="text-4xl text-gray-600">
				WinWinTravel frontend test task
			</h1>

			<button
				className="filter-btn"
				onClick={openModal}
			>
				Filter
			</button>

			{/* демо вывода — в реале тут будет фильтрация данных */}
			<pre>{JSON.stringify(SearchRequestFilter, null, 2)}</pre>
			
			{isModalOpen && (
				<ModalWin
					onClose={closeModal}
					filterItems={filterData.filterItems}
					draftFilters={draftFilters}
					SearchRequestFilter={SearchRequestFilter}
					setDraftFilters={setDraftFilters}
					onToggleFilter={toggleDraftFilter}
					onClearFilters={clearDraft}
					onApplyConfirmed={applyDraftFilters}
				/>
			)}
		</section>
	)
}