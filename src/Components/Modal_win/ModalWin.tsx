import { useState } from 'react'

import ConfirmDialog from '../ConfirmDialog/ConfirmDialog'
import './modalWin.css'

type Option = {
	id: string
	name: string
	description?: string
}

type FilterItem = {
	id: string
	name: string
	description?: string
	options: Option[]
}

type Props = {
	onClose: () => void
	filterItems: FilterItem[]
	draftFilters: Record<string, boolean>
	SearchRequestFilter: Record<string, boolean>
	setDraftFilters: (f: Record<string, boolean>) => void
	onToggleFilter: (id: string) => void
	onClearFilters: () => void
	onApplyConfirmed: () => void
}

export default function ModalWin({
	onClose,
	filterItems,
	draftFilters,
	SearchRequestFilter,
	setDraftFilters,
	onToggleFilter,
	onClearFilters,
	onApplyConfirmed
}: Props) {
	const [showConfirm, setShowConfirm] = useState(false)

	const handleApplyClick = () => {
		setShowConfirm(true)
	}

	const handleUseOld = () => {
		setDraftFilters(SearchRequestFilter)
		setShowConfirm(false)
	}

	const handleApplyNew = () => {
		setShowConfirm(false)
		onApplyConfirmed()
	}

	return (
		<div
			className="modal-overlay"
			onClick={onClose}
		>
			<div
				className="modal"
				onClick={e => e.stopPropagation()}
			>
				{/* Header */}
				<div className="modal-header">
					<h2 style={{ fontSize: '40px', fontWeight: 500 }}>Filter</h2>

					<div
						className="close-btn"
						onClick={onClose}
					>
						×
					</div>
				</div>

				{/* Content */}
				<div className="modal-content">
					{filterItems.map(section => (
						<section
							key={section.id}
							className="filter-section"
						>
							<h3>{section.name}</h3>

							<div className="filter-grid">
								{section.options.map(option => (
									<label
										key={option.id}
										title={option.description}
									>
										<input
											type="checkbox"
											checked={!!draftFilters[option.id]}
											onChange={() => onToggleFilter(option.id)}
										/>
										{option.name}
									</label>
								))}
							</div>
						</section>
					))}
				</div>

				{/* Footer */}
				<div className="modal-footer">
					<button
						className="apply-btn"
						onClick={handleApplyClick}
					>
						Apply
					</button>

					<button
						className="clear-btn"
						onClick={onClearFilters}
					>
						Clear all parameters
					</button>
				</div>

				{/* Confirm modal */}
				{showConfirm && (
					<ConfirmDialog
						onUseOld={handleUseOld}
						onApplyNew={handleApplyNew}
					/>
				)}
			</div>
		</div>
	)
}