import './confirm.css'

type Props = {
	onUseOld: () => void
	onApplyNew: () => void
}

export default function ConfirmDialog({ onUseOld, onApplyNew }: Props) {
	return (
		<div className="confirm-overlay">
			<div className="confirm-modal">
				<div className="confirm-header">
					<span>Do you want to apply new filter</span>
					<button onClick={onUseOld}>×</button>
				</div>

				<div className="confirm-actions">
					<button
						className="btn-secondary"
						onClick={onUseOld}
					>
						Use old filter
					</button>

					<button
						className="btn-primary"
						onClick={onApplyNew}
					>
						Apply new filter
					</button>
				</div>
			</div>
		</div>
	)
}
